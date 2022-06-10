import { FONTS, range } from '@/utils'

export const tools = {
  crop: {
    id: 'crop',
    icon: 'MdOutlineCrop',
    title: 'Crop Image',
    component: 'CropTool',
    children: [
      {
        id: 'freeCrop',
        icon: 'MdCropFree',
        title: 'Free Crop',
        value: null
      },
      {
        id: 'rotationRight',
        icon: 'MdCropPortrait',
        title: '3 : 4',
        value: 3 / 4
      },
      {
        id: 'rotationVertical',
        icon: 'MdCrop32',
        title: '3 : 2',
        value: 3 / 2
      },
      {
        id: 'rotationHorizontal',
        icon: 'MdCrop169',
        title: '16 : 9',
        value: 16 / 9
      }
    ]
  },
  rotation: {
    id: 'rotation',
    icon: 'MdRotateLeft',
    title: 'Rotate Image',
    component: 'RotateTool',
    children: [
      {
        id: 'rotationLeft',
        icon: 'AiOutlineRotateLeft',
        title: 'Left',
        value: -90
      },
      {
        id: 'rotationRight',
        icon: 'AiOutlineRotateRight',
        title: 'Right',
        value: 90
      },
      {
        id: 'rotationVertical',
        icon: 'CgEditFlipV',
        title: 'Flip Vertical',
        value: 180
      },
      {
        id: 'rotationHorizontal',
        icon: 'CgEditFlipH',
        title: 'Flip Horizontal',
        value: 180
      }
    ]
  },
  zoom: {
    id: 'zoom',
    icon: 'MdZoomOutMap',
    title: 'Zoom In/Out',
    component: 'ZoomTool',
    children: [
      {
        id: 'zoomIn',
        icon: 'AiOutlineZoomIn',
        title: 'Zoom In',
        value: 0.1
      },
      {
        id: 'zoomOut',
        icon: 'AiOutlineZoomOut',
        title: 'Zoom Out',
        value: -0.1
      }
    ]
  },
  text: {
    id: 'text',
    icon: 'MdTextFields',
    title: 'Add Text',
    component: 'TextTool',
    children: [
      {
        id: 'colors',
        title: 'Colors',
        component: 'Colors',
        icon: 'MdOutlineFormatColorText',
        childrens: {
          color: {
            key: 'color',
            value: '#000000',
            values: [
              '#000000',
              '#FFFFFF',
              '#FF0000',
              '#00FF00',
              '#0000FF',
              '#FFFF00',
              '#00FFFF',
              '#FF00FF',
              '#C0C0C0',
              '#808080',
              '#800000',
              '#808000',
              '#008000',
              '#800080',
              '#008080'
            ]
          }
        }
      },
      {
        id: 'fontStyle',
        title: 'Font Style',
        component: 'FontStyle',
        icon: 'ImFont',
        childrens: {
          fontFamily: {
            key: 'fontFamily',
            values: [...FONTS],
            value: 'Motserrat'
          },
          fontSize: {
            key: 'fontSize',
            values: range(12, 50),
            value: '16px'
          }
        }
      },
      {
        id: 'textStyle',
        title: 'Text Style',
        component: 'TextStyle',
        icon: 'RiTextSpacing',
        childrens: {
          textAlign: {
            value: 'unset',
            values: [
              {
                icon: 'FaAlignLeft',
                title: 'Left',
                key: 'textAlign',
                value: 'left'
              },
              {
                icon: 'FaAlignCenter',
                title: 'Center',
                key: 'textAlign',
                value: 'center'
              },
              {
                icon: 'FaAlignRight',
                title: 'Right',
                key: 'textAlign',
                value: 'right'
              },
              {
                icon: 'FaAlignJustify',
                title: 'Justify',
                key: 'textAlign',
                value: 'justify'
              }
            ]
          },
          textTransform: {
            value: 'none',
            values: [
              {
                icon: 'TbLetterCaseUpper',
                title: 'Uppercase',
                key: 'textTransform',
                value: 'uppercase'
              },
              {
                icon: 'TbLetterCaseLower',
                title: 'Lowercase',
                key: 'textTransform',
                value: 'lowercase'
              },
              {
                icon: 'TbLetterCase',
                title: 'capitalize',
                key: 'textTransform',
                value: 'capitalize'
              }
            ]
          },
          textDecoration: {
            value: 'none',
            values: [
              {
                icon: 'FaStrikethrough',
                title: 'Line Through',
                key: 'textDecoration',
                value: 'line-through'
              },
              {
                icon: 'FaUnderline',
                title: 'Underline',
                key: 'textDecoration',
                value: 'underline'
              }
            ]
          }
        }
      },
      {
        id: 'textVariant',
        title: 'Text Variant',
        component: 'TextVariant',
        icon: 'BsFileFont',
        childrens: {
          fontWeight: {
            value: 'normal',
            values: [
              {
                icon: 'FaBold',
                title: 'Bold',
                key: 'fontWeight',
                value: 'bold'
              }
            ]
          },
          fontStyle: {
            value: 'normal',
            values: [
              {
                icon: 'FaItalic',
                title: 'Italic',
                key: 'fontStyle',
                value: 'italic'
              }
            ]
          }
        }
      }
    ]
  }
}
