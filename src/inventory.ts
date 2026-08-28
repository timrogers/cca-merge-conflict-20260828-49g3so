const stock = new Map<string, number>();

export function checkStock(sku: string): number {
  return stock.get(sku) ?? 0;
}

export function restock(sku: string, quantity: number): void {
  stock.set(sku, checkStock(sku) + quantity);
}

// change 4
export const CHANGE_4 = 4;

// change 8
export const CHANGE_8 = 8;

// change 12
export const CHANGE_12 = 12;

// change 16
export const CHANGE_16 = 16;

// change 20
export const CHANGE_20 = 20;

// change 24
export const CHANGE_24 = 24;

// change 28
export const CHANGE_28 = 28;

// change 32
export const CHANGE_32 = 32;

// change 36
export const CHANGE_36 = 36;

// change 40
export const CHANGE_40 = 40;

// change 44
export const CHANGE_44 = 44;

// change 48
export const CHANGE_48 = 48;

// change 52
export const CHANGE_52 = 52;

// change 56
export const CHANGE_56 = 56;

// change 60
export const CHANGE_60 = 60;

// change 64
export const CHANGE_64 = 64;

// change 68
export const CHANGE_68 = 68;

// change 72
export const CHANGE_72 = 72;

// change 76
export const CHANGE_76 = 76;

// change 80
export const CHANGE_80 = 80;

// change 84
export const CHANGE_84 = 84;

// change 88
export const CHANGE_88 = 88;

// change 92
export const CHANGE_92 = 92;

// change 96
export const CHANGE_96 = 96;

// change 100
export const CHANGE_100 = 100;

// change 104
export const CHANGE_104 = 104;

// change 108
export const CHANGE_108 = 108;

// change 112
export const CHANGE_112 = 112;

// change 116
export const CHANGE_116 = 116;

// change 120
export const CHANGE_120 = 120;

// change 124
export const CHANGE_124 = 124;

// change 128
export const CHANGE_128 = 128;

// change 132
export const CHANGE_132 = 132;

// change 136
export const CHANGE_136 = 136;

// change 140
export const CHANGE_140 = 140;

// change 144
export const CHANGE_144 = 144;

// change 148
export const CHANGE_148 = 148;

// change 152
export const CHANGE_152 = 152;

// change 156
export const CHANGE_156 = 156;

// change 160
export const CHANGE_160 = 160;

// change 164
export const CHANGE_164 = 164;

// change 168
export const CHANGE_168 = 168;

// change 172
export const CHANGE_172 = 172;

// change 176
export const CHANGE_176 = 176;

// change 180
export const CHANGE_180 = 180;

// change 184
export const CHANGE_184 = 184;

// change 188
export const CHANGE_188 = 188;

// change 192
export const CHANGE_192 = 192;

// change 196
export const CHANGE_196 = 196;

// change 200
export const CHANGE_200 = 200;

// change 204
export const CHANGE_204 = 204;

// change 208
export const CHANGE_208 = 208;

// change 212
export const CHANGE_212 = 212;

// change 216
export const CHANGE_216 = 216;

// change 220
export const CHANGE_220 = 220;

// change 224
export const CHANGE_224 = 224;

// change 228
export const CHANGE_228 = 228;

// change 232
export const CHANGE_232 = 232;

// change 236
export const CHANGE_236 = 236;

// change 240
export const CHANGE_240 = 240;

// change 244
export const CHANGE_244 = 244;

// change 248
export const CHANGE_248 = 248;

// change 252
export const CHANGE_252 = 252;

// change 256
export const CHANGE_256 = 256;

// change 260
export const CHANGE_260 = 260;

// change 264
export const CHANGE_264 = 264;

// change 268
export const CHANGE_268 = 268;

// change 272
export const CHANGE_272 = 272;

// change 276
export const CHANGE_276 = 276;

// change 280
export const CHANGE_280 = 280;

// change 284
export const CHANGE_284 = 284;

// change 288
export const CHANGE_288 = 288;

// change 292
export const CHANGE_292 = 292;

// change 296
export const CHANGE_296 = 296;

// change 300
export const CHANGE_300 = 300;
