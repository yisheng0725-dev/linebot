// 所有卡片共用的配色和元件，要改風格改這裡就好
export const BLACK = '#000000'
export const WHITE = '#FFFFFF'
export const ORANGE = '#FF9A6B'
export const BLUE = '#74B3FF'
export const PINK = '#F7A8C4'
export const GREEN = '#8FD9B6'
export const YELLOW = '#FFE14D'

/** 純黑粗體文字，LINE 不接受空字串 */
export const text = (value, options) => ({
  type: 'text',
  text: value || '無資料',
  color: BLACK,
  weight: 'bold',
  size: '15px',
  ...options,
})

export const box = (layout, contents, options) => ({ type: 'box', layout, contents, ...options })

/** 粗黑框的色塊 */
export const frame = (contents, backgroundColor = WHITE, options) =>
  box('vertical', contents, {
    backgroundColor,
    borderColor: BLACK,
    borderWidth: '2px',
    ...options,
  })

/** 重點結論用的橫幅 */
export const ribbon = (value) =>
  frame([text(value, { size: '19px', align: 'center', wrap: true })], ORANGE, {
    paddingAll: '6px',
  })

/** 白底黑框的按鈕，selected 時變成黃底 */
export const button = (label, action, { selected = false, ...options } = {}) =>
  frame(
    [text(label, { size: '18px', align: 'center', adjustMode: 'shrink-to-fit' })],
    selected ? YELLOW : WHITE,
    {
      borderWidth: '3px',
      height: '46px',
      justifyContent: 'center',
      paddingStart: '2px',
      paddingEnd: '2px',
      action: { label, ...action },
      ...options,
    },
  )

/** 裝飾用的圓形 */
const dot = (backgroundColor, size, position) =>
  box('vertical', [], {
    position: 'absolute',
    width: `${size}px`,
    height: `${size}px`,
    cornerRadius: `${size / 2}px`,
    borderColor: BLACK,
    borderWidth: '2px',
    backgroundColor,
    ...position,
  })

/**
 * 卡片外框：上方是標籤和圓形裝飾，內容放在錯位的白色框裡
 * @param {object} options
 * @param {string} options.tag 上方標籤的文字
 * @param {string} options.color 底色
 * @param {string} options.size LINE bubble 的尺寸
 * @param {object[]} contents 內容
 */
export const card = ({ tag, color, size }, contents) => ({
  type: 'bubble',
  size,
  body: box(
    'vertical',
    [
      dot(color === PINK ? BLUE : PINK, 34, { offsetTop: '8px', offsetStart: '10px' }),
      dot(ORANGE, 14, { offsetTop: '30px', offsetStart: '40px' }),
      dot(YELLOW, 26, { offsetTop: '10px', offsetEnd: '14px' }),
      box(
        'horizontal',
        [
          frame([text(tag, { size: '14px', align: 'center' })], YELLOW, {
            flex: 0,
            paddingTop: '3px',
            paddingBottom: '3px',
            paddingStart: '12px',
            paddingEnd: '12px',
          }),
        ],
        { justifyContent: 'center' },
      ),
      frame(contents, WHITE, { paddingAll: '12px', spacing: 'md', margin: 'md' }),
    ],
    {
      backgroundColor: color,
      paddingTop: '10px',
      paddingStart: '8px',
      paddingEnd: '16px',
      paddingBottom: '16px',
    },
  ),
})
