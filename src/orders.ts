export interface Order {
  id: string;
  items: string[];
  status: "open" | "cancelled";
}

export function createOrder(id: string, items: string[]): Order {
  return { id, items, status: "open" };
}

export function cancelOrder(order: Order): Order {
  return { ...order, status: "cancelled" };
}

// change 2
export const CHANGE_2 = 2;

// change 6
export const CHANGE_6 = 6;

// change 10
export const CHANGE_10 = 10;

// change 14
export const CHANGE_14 = 14;

// change 18
export const CHANGE_18 = 18;

// change 22
export const CHANGE_22 = 22;

// change 26
export const CHANGE_26 = 26;

// change 30
export const CHANGE_30 = 30;

// change 34
export const CHANGE_34 = 34;

// change 38
export const CHANGE_38 = 38;

// change 42
export const CHANGE_42 = 42;

// change 46
export const CHANGE_46 = 46;

// change 50
export const CHANGE_50 = 50;

// change 54
export const CHANGE_54 = 54;

// change 58
export const CHANGE_58 = 58;

// change 62
export const CHANGE_62 = 62;

// change 66
export const CHANGE_66 = 66;

// change 70
export const CHANGE_70 = 70;

// change 74
export const CHANGE_74 = 74;

// change 78
export const CHANGE_78 = 78;

// change 82
export const CHANGE_82 = 82;

// change 86
export const CHANGE_86 = 86;

// change 90
export const CHANGE_90 = 90;

// change 94
export const CHANGE_94 = 94;

// change 98
export const CHANGE_98 = 98;

// change 102
export const CHANGE_102 = 102;

// change 106
export const CHANGE_106 = 106;

// change 110
export const CHANGE_110 = 110;

// change 114
export const CHANGE_114 = 114;

// change 118
export const CHANGE_118 = 118;

// change 122
export const CHANGE_122 = 122;

// change 126
export const CHANGE_126 = 126;

// change 130
export const CHANGE_130 = 130;

// change 134
export const CHANGE_134 = 134;

// change 138
export const CHANGE_138 = 138;

// change 142
export const CHANGE_142 = 142;

// change 146
export const CHANGE_146 = 146;

// change 150
export const CHANGE_150 = 150;

// change 154
export const CHANGE_154 = 154;

// change 158
export const CHANGE_158 = 158;

// change 162
export const CHANGE_162 = 162;

// change 166
export const CHANGE_166 = 166;

// change 170
export const CHANGE_170 = 170;

// change 174
export const CHANGE_174 = 174;

// change 178
export const CHANGE_178 = 178;

// change 182
export const CHANGE_182 = 182;

// change 186
export const CHANGE_186 = 186;

// change 190
export const CHANGE_190 = 190;

// change 194
export const CHANGE_194 = 194;

// change 198
export const CHANGE_198 = 198;

// change 202
export const CHANGE_202 = 202;

// change 206
export const CHANGE_206 = 206;

// change 210
export const CHANGE_210 = 210;

// change 214
export const CHANGE_214 = 214;

// change 218
export const CHANGE_218 = 218;

// change 222
export const CHANGE_222 = 222;

// change 226
export const CHANGE_226 = 226;

// change 230
export const CHANGE_230 = 230;

// change 234
export const CHANGE_234 = 234;

// change 238
export const CHANGE_238 = 238;

// change 242
export const CHANGE_242 = 242;

// change 246
export const CHANGE_246 = 246;

// change 250
export const CHANGE_250 = 250;

// change 254
export const CHANGE_254 = 254;

// change 258
export const CHANGE_258 = 258;

// change 262
export const CHANGE_262 = 262;

// change 266
export const CHANGE_266 = 266;

// change 270
export const CHANGE_270 = 270;

// change 274
export const CHANGE_274 = 274;

// change 278
export const CHANGE_278 = 278;

// change 282
export const CHANGE_282 = 282;

// change 286
export const CHANGE_286 = 286;

// change 290
export const CHANGE_290 = 290;

// change 294
export const CHANGE_294 = 294;

// change 298
export const CHANGE_298 = 298;
