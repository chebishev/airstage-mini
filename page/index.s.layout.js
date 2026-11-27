import { px } from '@zos/utils'
import { align, text_style } from '@zos/ui'
import { getDeviceInfo } from "@zos/device";
import { setStatusBarVisible } from '@zos/ui'

setStatusBarVisible(false)

const { width: DEVICE_WIDTH } = getDeviceInfo();

export const pickerColumn = {
  font_size: px(22),
  select_font_size: px(30),
  col_width: px(84),
}

export const FETCH_RESULT_TEXT = {
  x: px(50),
  y: px(100),
  w: DEVICE_WIDTH - 2 * px(50),
  h: px(160),
  color: 0xffffff,
  text_size: px(36),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.WRAP,
};