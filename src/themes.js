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
  blue: {
    b200: '#92D2E6',
    b290: '#19CBFF',
    b300: '#00C5FF',
    b700: '#2B7FA4',
  },
  grayscale: {
    g0: '#FFFFFF',
    g50: '#FAFAFA',
    g100: '#F5F5F5',
    g200: '#EEEEEE',
    g300: '#E0E0E0',
    g400: '#BDBDBD',
    g500: '#9E9E9E',
    g600: '#757575',
    g700: '#616161',
    g800: '#424242',
    g900: '#212121',
    g1000: '#000000',
  },
  green: {
    g200: '#B3C95D',
    g290: '#7DBF27',
    g300: '#6FB80F',
    g700: '#41864D',
  },
  orange: {
    o200: '#D57D3B',
    o300: '#FF7A00',
    o700: '#B15118',
  },
  copper: {
    c200: '#F07C4A',
    c300: '#C76136',
    c700: '#B04B20',
  },
  red: {
    r200: '#E56655',
    r290: '#ED593C',
    r300: '#EB4626',
    r700: '#963F3B',
  },
  yellow: {
    y200: '#F3BE5C',
    y290: '#F2BC18',
    y300: '#FCC419',
    y700: '#C38717',
  },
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
    web: {
      w1: '2.8rem',
      w2: '2rem',
      w3: '1.6rem',
      w4: '1.4rem',
      w5: '1.2rem',
    },
    roaster: {
      r1: '9.6rem',
      r2: '6rem',
      r3: '4rem',
      r4: '2.8rem',
      r5: '2.6rem',
      r6: '2.4rem',
      r7: '1.8rem',
      r8: '1.4rem',
    },
  },
  type: {
    avenirNext: 'AvenirNext',
  },
  weight: {
    w1: '700',
    w2: '600',
    w3: '500',
    w4: '400',
  },
}


// ------------- DECISIONS -------------
export const mainTheme = {
  backgroundColor: {
    alternative: colors.blue.b300,
    critical: colors.red.r300,
    dark: colors.grayscale.g900,
    default: colors.grayscale.g1000,
    light: colors.grayscale.g100,
    primary: colors.grayscale.g1000,
    secondary: colors.grayscale.g0,
    success: colors.green.g300,
    tertiary: colors.yellow.y300,
  },

  border: {
    alternative: colors.blue.b300,
    critical: colors.red.r300,
    dark: colors.grayscale.g900,
    light: colors.grayscale.g100,
    primary: colors.grayscale.g1000,
    secondary: colors.grayscale.g0,
    success: colors.green.g300,
    tertiary: colors.yellow.y300,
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
        h1: typography.size.web.w1,
        h2: typography.size.web.w2,
      },
      mobile: {
        h1: typography.size.web.w2,
        h2: typography.size.web.w3,
      },
      constant: {
        h3: typography.size.web.w3,
        h4: typography.size.web.w4,
        icon: typography.size.web.w2,
        text: typography.size.web.w3,
        textLarge: typography.size.web.w2,
        textSmall: typography.size.web.w4,
        textXs: typography.size.web.w5,
      },
    },
    weight: {
      bold: typography.weight.w1,
      semibold: typography.weight.w2,
      medium: typography.weight.w3,
      regular: typography.weight.w4,
    },
  },

  textColor: {
    critical: colors.red.r300,
    dark: colors.grayscale.g900,
    default: colors.grayscale.g1000,
    light: colors.grayscale.g100,
    primary: colors.grayscale.g1000,
    secondary: colors.grayscale.g0,
    success: colors.green.g300,
    tertiary: colors.yellow.y300,
  },
}
