import WebFont from 'webfontloader'
export const FONTS = [
  'Montserrat',
  'Roboto',
  'Open Sans',
  'Raleway',
  'Smooch',
  'Delius',
  'Audiowide',
  'Bungee',
  'Blaka Hollow',
  'Permanent Marker',
  'Shadows Into Light',
  'Pacifico',
  'Indie Flower',
  'Teko',
  'Lobster',
  'Josefin Sans',
  'Kdam Thmor Pro'
]

export const loadFonts = () => {
  WebFont.load({
    google: {
      families: [...FONTS]
    }
  })
}
