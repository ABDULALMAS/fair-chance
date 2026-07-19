// Simplified stylised India map — abstract state regions.
// Not a geographically accurate map; sized to a 480x520 viewBox.
export interface StateRegion {
  id: string;
  name: string;
  d: string;
  labelX: number;
  labelY: number;
}

export const INDIA_STATES: StateRegion[] = [
  { id: "JK", name: "Jammu & Kashmir", d: "M120,40 L200,30 L230,70 L200,110 L140,105 Z", labelX: 175, labelY: 75 },
  { id: "PB", name: "Punjab", d: "M140,110 L200,110 L205,140 L155,145 Z", labelX: 175, labelY: 128 },
  { id: "HP", name: "Himachal Pradesh", d: "M200,110 L235,105 L245,140 L205,140 Z", labelX: 222, labelY: 125 },
  { id: "UK", name: "Uttarakhand", d: "M235,110 L275,120 L280,155 L245,150 Z", labelX: 258, labelY: 135 },
  { id: "DL", name: "Delhi", d: "M195,148 L215,145 L215,165 L195,165 Z", labelX: 205, labelY: 158 },
  { id: "HR", name: "Haryana", d: "M155,148 L200,148 L205,180 L160,180 Z", labelX: 180, labelY: 165 },
  { id: "RJ", name: "Rajasthan", d: "M80,155 L160,150 L170,220 L100,235 L70,200 Z", labelX: 125, labelY: 195 },
  { id: "UP", name: "Uttar Pradesh", d: "M205,155 L295,160 L305,215 L215,225 Z", labelX: 255, labelY: 195 },
  { id: "BR", name: "Bihar", d: "M305,180 L365,190 L370,225 L310,225 Z", labelX: 335, labelY: 208 },
  { id: "SK", name: "Sikkim", d: "M355,175 L378,175 L378,192 L355,192 Z", labelX: 366, labelY: 184 },
  { id: "AR", name: "Arunachal Pradesh", d: "M395,155 L455,150 L465,185 L400,185 Z", labelX: 428, labelY: 170 },
  { id: "AS", name: "Assam", d: "M380,185 L455,190 L455,220 L385,220 Z", labelX: 418, labelY: 205 },
  { id: "NL", name: "Nagaland", d: "M445,190 L465,190 L465,215 L445,215 Z", labelX: 455, labelY: 202 },
  { id: "MN", name: "Manipur", d: "M440,220 L465,220 L465,240 L440,240 Z", labelX: 452, labelY: 230 },
  { id: "MZ", name: "Mizoram", d: "M420,240 L445,240 L445,270 L420,270 Z", labelX: 432, labelY: 255 },
  { id: "TR", name: "Tripura", d: "M400,235 L420,235 L420,258 L400,258 Z", labelX: 410, labelY: 246 },
  { id: "ML", name: "Meghalaya", d: "M380,220 L430,222 L430,240 L380,240 Z", labelX: 405, labelY: 231 },
  { id: "WB", name: "West Bengal", d: "M335,225 L380,225 L380,290 L345,300 L330,270 Z", labelX: 355, labelY: 265 },
  { id: "JH", name: "Jharkhand", d: "M280,230 L335,228 L330,270 L285,270 Z", labelX: 305, labelY: 250 },
  { id: "OD", name: "Odisha", d: "M275,275 L340,275 L340,335 L285,335 Z", labelX: 310, labelY: 305 },
  { id: "CG", name: "Chhattisgarh", d: "M225,240 L280,240 L280,300 L230,300 Z", labelX: 252, labelY: 270 },
  { id: "MP", name: "Madhya Pradesh", d: "M140,225 L225,225 L225,290 L145,290 Z", labelX: 182, labelY: 258 },
  { id: "GJ", name: "Gujarat", d: "M55,235 L140,232 L140,300 L60,290 Z", labelX: 100, labelY: 265 },
  { id: "MH", name: "Maharashtra", d: "M90,295 L230,300 L235,365 L110,360 Z", labelX: 165, labelY: 330 },
  { id: "TG", name: "Telangana", d: "M195,365 L260,362 L255,405 L200,405 Z", labelX: 225, labelY: 385 },
  { id: "AP", name: "Andhra Pradesh", d: "M200,405 L275,405 L285,470 L215,465 Z", labelX: 245, labelY: 435 },
  { id: "KA", name: "Karnataka", d: "M140,365 L200,368 L210,455 L155,455 Z", labelX: 178, labelY: 410 },
  { id: "GA", name: "Goa", d: "M118,370 L140,370 L140,395 L118,395 Z", labelX: 128, labelY: 383 },
  { id: "KL", name: "Kerala", d: "M150,455 L195,455 L200,510 L160,510 Z", labelX: 175, labelY: 485 },
  { id: "TN", name: "Tamil Nadu", d: "M195,455 L275,470 L260,510 L200,510 Z", labelX: 230, labelY: 485 },
];
