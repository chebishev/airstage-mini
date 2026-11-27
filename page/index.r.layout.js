import { px } from '@zos/utils'
import { align, text_style } from '@zos/ui'
import { getDeviceInfo } from "@zos/device";

const { width: DEVICE_WIDTH } = getDeviceInfo();

export const pickerColumn = {
  font_size: px(22), // font for the other items in the list
  select_font_size: px(30),
  col_width: px(84),
}

export const FETCH_RESULT_TEXT = {
  x: px(56),
  y: px(74),
  w: DEVICE_WIDTH - 2 * px(56),
  h: px(200),
  color: 0xffffff,
  text_size: px(36),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.WRAP,
};