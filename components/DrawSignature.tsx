"use client";

import { useEffect, useId, useRef } from "react";

const JD_STROKES = [
  "M13.5022 183.411C243.502 51.4108 585.002 -11.0892 815.502 22.4107C978.141 46.048 1008 130.911 959.002 229.911C910.002 328.911 743.002 438.995 470.502 489.411",
  "M585.002 21.8242C638.888 164.685 636.816 337.752 654.502 488.824",
  "M243.502 97.9106C262.502 128.911 365.502 468.911 262.502 515.911C262.502 515.911 184.502 561.411 49.5022 489.411"
];

const SURNAME = [
  {
    "letter": "C",
    "outline": "M28.80 15.47Q29.87 13.60 31.20 11.90Q32.53 10.20 33.83 8.50Q35.13 6.80 36.27 5.00Q37.40 3.20 38.07 1.13Q37.93 1.00 37.87 0.80Q37.80 0.60 37.67 0.47Q35.40 1.13 33.10 1.60Q30.80 2.07 28.80 3.13Q20 7.80 13.77 14.63Q7.53 21.47 4.40 31.13Q4 32.33 4 33.33Q4 35.13 5.03 36.33Q6.07 37.53 8.20 37.53Q9.27 37.53 10.27 37.27Q14.13 36.27 17.60 34.57Q21.07 32.87 24.30 30.70Q27.53 28.53 30.57 26.10Q33.60 23.67 36.67 21.27Q37 21.00 37.33 20.90Q37.67 20.80 38 20.67Q38.20 20.87 38.47 21.27Q33.67 25.53 29.07 29.43Q24.47 33.33 19.47 37.00Q18.40 37.80 17.13 38.53Q15.87 39.27 14.57 39.83Q13.27 40.40 12 40.73Q10.73 41.07 9.73 41.07Q7.80 41.07 6.03 40.20Q4.27 39.33 2.93 37.93Q1.60 36.53 0.80 34.77Q0 33.00 0 31.20Q0 29.40 0.47 27.73Q2.33 20.73 6.43 15.23Q10.53 9.73 15.87 5.07Q17.53 3.60 19.60 2.03Q21.67 0.47 23.93-0.80Q26.20-2.07 28.57-2.87Q30.93-3.67 33.33-3.67Q34.40-3.67 35.70-3.27Q37-2.87 38.07-2.13Q39.13-1.40 39.87-0.43Q40.60 0.53 40.60 1.73Q40.60 2.60 39.93 3.80Q39.27 5.00 38.27 6.30Q37.27 7.60 36.17 8.83Q35.07 10.07 34.27 11.07Q33.13 12.40 31.93 13.57Q30.73 14.73 29.60 16.00Q29.40 15.87 29.20 15.73Q29 15.60 28.80 15.47Z",
    "trace": "M29.3 15.5 Q36 8 39 2 Q40 -3 33 -2 C22 -1 8 12 3 27 Q-2 40 10 39 Q20 38 37.6 21.1",
    "brush": 9.0
  },
  {
    "letter": "h",
    "outline": "M47 22.07Q46.60 22.20 46.17 22.27Q45.73 22.33 45.40 22.53Q36.40 28.27 30.40 36.93Q30.27 37.07 30.13 37.20Q30.00 37.33 29.87 37.47Q29.53 37.27 29.37 37.17Q29.20 37.07 28.97 36.90Q28.73 36.73 28.37 36.47Q28 36.20 27.33 35.67Q27.07 35.53 27.40 34.17Q27.73 32.80 28.80 31.07Q34.40 22.00 39.73 13.13Q45.07 4.27 50.93-4.73Q51.87-3.60 52.50-2.80Q53.13-2.00 53.87-1.13Q49.20 6.07 44.63 13.13Q40.07 20.20 35.27 27.67Q38.13 25.20 40.70 23.00Q43.27 20.80 45.80 18.67Q47.13 17.53 48.60 17.53Q50.53 17.53 51.57 18.50Q52.60 19.47 52.60 20.40Q52.60 21.13 51.93 22.60Q50.53 25.53 49.17 28.40Q47.80 31.27 46.47 34.20Q46.40 34.33 46.40 34.63Q46.40 34.93 46.33 35.47Q48.80 34.33 50.87 32.80Q52.93 31.27 54.83 29.53Q56.73 27.80 58.57 26.03Q60.40 24.27 62.40 22.67Q62.33 23.33 61.40 24.67Q60.47 26.00 59 27.60Q57.53 29.20 55.73 30.93Q53.93 32.67 52.17 34.17Q50.40 35.67 48.80 36.77Q47.20 37.87 46.20 38.27Q44.60 37.53 43.67 36.47Q42.73 35.40 42.73 33.80Q42.73 32.53 43.20 31.03Q43.67 29.53 44.33 28.00Q45 26.47 45.73 24.93Q46.47 23.40 47 22.07Q46.93 21.93 46.93 21.93Q47 21.93 47 22.00L46.93 21.93Q46.87 21.93 47 22.07Q46.93 21.93 46.93 21.93Q46.93 21.93 47 22.00Q46.93 21.93 46.93 21.93Q46.93 21.87 46.97 21.93Q47 22.00 47 22.07Z",
    "trace": "M52 -3 L29 35 Q37 27 47 20 Q52 18 49 24 L45 33 Q43 38 49 35 Q55 31 62 23",
    "brush": 6.5
  },
  {
    "letter": "o",
    "outline": "M75.93 26.27Q78.47 26.13 81.30 25.73Q84.13 25.33 87.40 24.73L87.60 25.53Q86.67 25.87 85.23 26.20Q83.80 26.53 82.23 26.87Q80.67 27.20 79.23 27.53Q77.80 27.87 76.93 28.07Q76.20 28.20 75.90 28.23Q75.60 28.27 75.40 28.60Q75 29.33 73.47 31.03Q71.93 32.73 69.93 34.47Q67.93 36.20 65.77 37.53Q63.60 38.87 61.80 38.87Q60.67 38.87 59.77 38.40Q58.87 37.93 58.17 37.23Q57.47 36.53 57.10 35.63Q56.73 34.73 56.73 33.87Q56.73 33.40 56.80 32.97Q56.87 32.53 57.00 32.07Q58.27 26.80 61.43 23.07Q64.60 19.33 69.20 16.80Q70.47 16.07 71.80 16.07Q73.33 16.07 74.23 17.13Q75.13 18.20 75.60 19.77Q76.07 21.33 76.10 23.10Q76.13 24.87 75.93 26.27M68.13 22.60Q65 25.47 62.57 28.47Q60.13 31.47 59.40 35.53Q60.00 35.87 61.07 35.87Q62.33 35.87 63.93 35.27Q65.53 34.67 67.17 33.63Q68.80 32.60 70.33 31.17Q71.87 29.73 73 28.13Q71.80 27.80 71 27.43Q70.20 27.07 69.67 26.47Q69.13 25.87 68.80 24.93Q68.47 24.00 68.13 22.60M73.27 19.73Q71.73 20.13 71.27 21.20Q70.80 22.27 70.80 23.53Q70.80 24.80 71.73 26.07Q73.20 26.93 74.07 26.07Q74.27 24.53 74.10 23.00Q73.93 21.47 73.27 19.73Z",
    "trace": "M73 18 Q66 18 60 28 Q55 37 62 37 Q70 36 74 27 Q77 19 73 18 Q69 20 70 24 Q71 30 87 25",
    "brush": 6.5
  },
  {
    "letter": "u",
    "outline": "M92.93 29.40Q92 30.27 90.80 31.53Q89.60 32.80 88.33 34.00Q87.07 35.20 85.90 36.07Q84.73 36.93 83.93 36.93Q82.53 36.93 81.67 35.73Q80.80 34.53 80.80 32.67Q80.80 31.60 81.20 30.87Q82.93 27.73 84.80 24.77Q86.67 21.80 88.60 18.80Q89 18.20 89.87 17.90Q90.73 17.60 91.60 17.13Q92.67 17.00 92.97 17.73Q93.27 18.47 93.13 19.53Q88.53 26.53 84.07 33.13Q84.13 33.67 84.33 33.77Q84.53 33.87 84.87 33.87Q87.33 31.73 89.70 29.67Q92.07 27.60 94.60 25.60Q95.80 24.67 96.77 23.43Q97.73 22.20 98.80 21.03Q99.87 19.87 101.17 18.97Q102.47 18.07 104.33 17.73Q105.07 18.13 105.53 18.60Q106 19.07 105.87 19.93Q103.07 23.27 100.37 26.67Q97.67 30.07 96.27 34.33Q101.47 32.13 105.93 28.77Q110.40 25.40 114.67 21.60Q114.80 21.87 114.97 22.07Q115.13 22.27 115.27 22.47Q111.07 26.67 106.67 30.50Q102.27 34.33 97.20 37.13Q94.73 36.40 93.67 35.40Q92.60 34.40 92.60 32.73Q92.60 32.20 92.77 31.60Q92.93 31.00 92.93 30.27Q92.93 29.93 92.80 29.40Q92.87 29.47 93 29.47Q92.87 29.53 92.87 29.53Q92.87 29.40 92.93 29.40Q92.87 29.40 92.87 29.53Q92.93 29.47 93 29.47Q92.87 29.47 92.80 29.40L92.93 29.40Z",
    "trace": "M91 18 Q85 26 82.4 32 Q82 37 86 34 L104 19 Q96 28 94.6 33 Q94 37 98 35 Q105 31 114.7 22",
    "brush": 6.5
  },
  {
    "letter": "d",
    "outline": "M123.87 21.33Q120.93 24.73 118.07 28.03Q115.20 31.33 112.20 34.67Q111.20 35.80 110.37 36.30Q109.53 36.80 108.73 36.80Q107.20 36.80 105.97 35.43Q104.73 34.07 104.73 32.33Q104.73 31.93 104.80 31.50Q104.87 31.07 105.07 30.60Q106.07 28.13 107.33 25.83Q108.60 23.53 110.23 21.57Q111.87 19.60 113.90 18.03Q115.93 16.47 118.53 15.33Q119.07 15.13 119.57 15.00Q120.07 14.87 120.60 14.87Q122.80 14.87 125.20 17.60Q129.13 12.20 132.87 6.77Q136.60 1.33 140.60-4.00Q141.33-4.93 141.87-5.43Q142.40-5.93 143-5.93Q144.07-5.93 145.87-3.87Q145.67-3.40 145.43-2.90Q145.20-2.40 144.87-1.87Q140.47 4.80 136.10 11.33Q131.73 17.87 127.40 24.53Q126.67 25.67 125.80 27.20Q124.93 28.73 124.17 30.33Q123.40 31.93 122.90 33.37Q122.40 34.80 122.40 35.67L122.40 36.13Q124.60 35.13 126.53 33.77Q128.47 32.40 130.27 30.90Q132.07 29.40 133.77 27.77Q135.47 26.13 137.20 24.53Q137.33 24.60 137.47 24.67Q137.60 24.73 137.73 24.80Q137.53 25.33 137.37 25.87Q137.20 26.40 136.87 26.73Q134 29.60 131.13 32.47Q128.27 35.33 125.20 38.00Q124.40 38.60 122.93 38.60Q121.20 38.60 119.77 37.57Q118.33 36.53 118.33 34.80Q118.33 34.13 118.60 33.60Q119.73 30.47 121.10 27.43Q122.47 24.40 123.80 21.33Q124.33 21.07 124.60 21.00Q124.60 20.93 124.53 20.87Q124.53 20.93 124.57 20.97Q124.60 21.00 124.60 21.07Q124.40 21.13 124.20 21.20Q124 21.27 123.87 21.33M109.27 32.53Q113.20 30.00 116.37 26.67Q119.53 23.33 122.60 19.87Q117.80 21.60 114.63 24.87Q111.47 28.13 109.27 32.53M124.67 20.93Q124.33 21.07 123.80 21.33L123.87 21.33Q124 21.27 124.20 21.20Q124.40 21.13 124.60 21.07L124.67 20.93M124.60 21.07Q124.60 21.00 124.57 20.97Q124.53 20.93 124.53 20.87Q124.60 20.93 124.60 21.00Q124.60 21.07 124.60 21.07Z",
    "trace": "M124.8 18.5 Q121 14 115 19 Q109 24 107 31 Q104 39 111 34 Q129 15 144 -4 Q131 15 122 32 Q118 40 125 36 Q132 31 137 25",
    "brush": 7.8
  },
  {
    "letter": "h",
    "outline": "M150.27 22.07Q149.87 22.20 149.43 22.27Q149 22.33 148.67 22.53Q139.67 28.27 133.67 36.93Q133.53 37.07 133.40 37.20Q133.27 37.33 133.13 37.47Q132.80 37.27 132.63 37.17Q132.47 37.07 132.23 36.90Q132.00 36.73 131.63 36.47Q131.27 36.20 130.60 35.67Q130.33 35.53 130.67 34.17Q131.00 32.80 132.07 31.07Q137.67 22.00 143 13.13Q148.33 4.27 154.20-4.73Q155.13-3.60 155.77-2.80Q156.40-2.00 157.13-1.13Q152.47 6.07 147.90 13.13Q143.33 20.20 138.53 27.67Q141.40 25.20 143.97 23.00Q146.53 20.80 149.07 18.67Q150.40 17.53 151.87 17.53Q153.80 17.53 154.83 18.50Q155.87 19.47 155.87 20.40Q155.87 21.13 155.20 22.60Q153.80 25.53 152.43 28.40Q151.07 31.27 149.73 34.20Q149.67 34.33 149.67 34.63Q149.67 34.93 149.60 35.47Q152.07 34.33 154.13 32.80Q156.20 31.27 158.10 29.53Q160 27.80 161.83 26.03Q163.67 24.27 165.67 22.67Q165.60 23.33 164.67 24.67Q163.73 26.00 162.27 27.60Q160.80 29.20 159 30.93Q157.20 32.67 155.43 34.17Q153.67 35.67 152.07 36.77Q150.47 37.87 149.47 38.27Q147.87 37.53 146.93 36.47Q146 35.40 146 33.80Q146 32.53 146.47 31.03Q146.93 29.53 147.60 28.00Q148.27 26.47 149 24.93Q149.73 23.40 150.27 22.07Q150.20 21.93 150.20 21.93Q150.27 21.93 150.27 22.00L150.20 21.93Q150.13 21.93 150.27 22.07Q150.20 21.93 150.20 21.93Q150.20 21.93 150.27 22.00Q150.20 21.93 150.20 21.93Q150.20 21.87 150.23 21.93Q150.27 22.00 150.27 22.07Z",
    "trace": "M155 -3 L132.5 35 Q140 27 150 20 Q155 18 152 24 L148 33 Q146 38 152 35 Q158 31 165 23",
    "brush": 6.5
  },
  {
    "letter": "a",
    "outline": "M173.80 28.33Q172.67 29.53 171.33 31.13Q170 32.73 168.67 34.17Q167.33 35.60 166.10 36.60Q164.87 37.60 164 37.60Q163.13 37.60 162.40 37.17Q161.67 36.73 161.13 36.03Q160.60 35.33 160.30 34.53Q160 33.73 160 32.93Q160 32.13 160.33 31.00Q164.27 19.67 175.53 16.07Q176.20 15.93 176.53 15.93Q177.53 15.93 178.60 16.37Q179.67 16.80 180.60 17.47Q181.53 18.13 182.13 19.00Q182.73 19.87 182.73 20.73Q182.73 21.40 182.50 22.07Q182.27 22.73 181.93 23.33Q180.40 26.13 178.77 28.87Q177.13 31.60 175.60 34.53Q180.53 32.73 184.63 29.70Q188.73 26.67 192.93 23.40Q192.87 23.73 192.83 24.17Q192.80 24.60 192.53 24.80Q189.13 27.87 185.70 30.83Q182.27 33.80 178.67 36.73Q177.47 37.73 176.07 37.73Q174.60 37.73 173.33 36.70Q172.07 35.67 172.07 34.27Q172.07 33.67 172.27 32.70Q172.47 31.73 172.80 30.73Q173.13 29.73 173.57 28.93Q174 28.13 174.53 27.87Q174.40 27.73 174 27.47Q173.93 27.80 173.80 28.33M178.67 20.00Q176.33 21.20 174.13 22.53Q171.93 23.87 169.97 25.53Q168 27.20 166.37 29.30Q164.73 31.40 163.60 34.07Q166.13 32.87 168.13 31.17Q170.13 29.47 171.83 27.57Q173.53 25.67 175.17 23.70Q176.80 21.73 178.67 20.00M173.80 28.33Q173.93 27.80 174 27.47Q174.40 27.73 174.53 27.87Q174 28.13 173.73 28.33L173.80 28.33Z",
    "trace": "M179.5 19 Q176 15 170 20 Q164 25 162 31 Q160 39 166 35 Q174 28 181 21 Q176 29 174 34 Q173 39 178 35 Q185 29 192.5 24",
    "brush": 9.1
  },
  {
    "letter": "r",
    "outline": "M199.60 24.27Q196.07 26.93 192.70 30.13Q189.33 33.33 186.80 37.67L186.40 37.67Q185.27 37.67 184.53 37.00Q183.80 36.33 183.80 35.20Q183.80 34.07 184.30 32.77Q184.80 31.47 185.47 30.53Q187.73 27.27 190.07 24.07Q192.40 20.87 194.73 17.67Q195 17.33 195.37 17.07Q195.73 16.80 196.20 16.40Q196.93 17.00 197.57 17.60Q198.20 18.20 199.13 18.93Q197.67 20.87 196.30 22.73Q194.93 24.60 193.53 26.53Q193.67 26.67 193.67 26.73Q196 24.80 198.23 22.97Q200.47 21.13 202.60 19.40Q204.13 19.73 204.80 20.00Q205.47 20.27 205.47 21.13Q205.47 21.67 205.23 22.43Q205 23.20 204.67 24.33Q207.40 23.80 209.97 23.23Q212.53 22.67 215.53 22.07Q215 22.87 214.77 23.47Q214.53 24.07 214.13 24.27Q211.87 25.53 209.53 26.30Q207.20 27.07 204.67 27.07Q203.60 27.07 202.97 26.90Q202.33 26.73 201.83 26.37Q201.33 26.00 200.87 25.50Q200.40 25.00 199.60 24.27Z",
    "trace": "M197.4 18 Q191 26 186 35 Q193 26 201.5 21.5 Q203 20 203 24 Q202 27 214.5 23",
    "brush": 6.5
  },
  {
    "letter": "y",
    "outline": "M221.53 28.80Q220.53 29.80 219.13 31.20Q217.73 32.60 216.27 33.90Q214.80 35.20 213.40 36.13Q212 37.07 211 37.07Q209.47 37.07 208.47 35.73Q207.47 34.40 207.47 32.87Q207.47 32.60 207.60 32.20Q210.60 24.27 216.67 17.40Q217.53 18.07 218.50 18.60Q219.47 19.13 219.47 20.00Q219.47 20.73 218.67 22.13Q217.87 23.53 216.77 25.20Q215.67 26.87 214.47 28.57Q213.27 30.27 212.40 31.53Q212.13 31.93 212.03 32.47Q211.93 33.00 211.80 33.47Q211.93 33.60 212.07 33.70Q212.20 33.80 212.33 33.87Q216.20 29.87 220.07 25.83Q223.93 21.80 228 17.53Q228.73 18.40 229.43 19.17Q230.13 19.93 231 20.87Q228.67 24.87 226.43 28.73Q224.20 32.60 221.73 36.33Q219.47 39.67 217 42.80Q214.53 45.93 211.93 48.93Q211.13 49.87 209.90 51.03Q208.67 52.20 207.37 53.20Q206.07 54.20 204.87 54.87Q203.67 55.53 202.87 55.53Q202.07 55.53 201.30 55.13Q200.53 54.73 199.93 54.13Q199.33 53.53 198.97 52.77Q198.60 52.00 198.60 51.20Q198.60 50.40 199.07 49.47Q199.53 48.53 200.23 47.57Q200.93 46.60 201.73 45.70Q202.53 44.80 203.27 44.07Q205.60 41.73 208.50 40.43Q211.40 39.13 214.33 37.80Q214.47 38.07 214.73 38.47Q214.33 38.80 213.93 39.10Q213.53 39.40 213 39.60Q209.73 40.93 207.03 43.00Q204.33 45.07 202.40 48.07Q201.87 48.87 201.47 49.87Q201.07 50.87 200.47 52.20Q204 51.00 206.40 49.07Q208.80 47.13 210.67 44.67Q213.60 40.80 216.23 36.77Q218.87 32.73 221.60 28.73Q221.53 28.67 221.53 28.67L221.53 28.80L221.53 28.67Q221.53 28.73 221.60 28.73L221.53 28.80Z",
    "trace": "M217.6 19 Q211 26 209.5 32 Q207.5 38 214 33 L229 19.5 Q219 39 208 50 Q201 57 200 52 Q201 47 207 43 L214 38.5",
    "brush": 7.5
  }
];

const JD_SCALE = 0.086;
const JD_Y = -3;
const SURNAME_X = 84;
const INK_WIDTH = 36;
const LIFT_MS = 90;
const HOLD_MS = 2500;
const SPEED = 225; // SVG units per second

type DrawSignatureProps = {
  className?: string;
  loop?: boolean;
};

/**
 * Standalone animated signature. Exact JD source curves and Choudhary
 * outlines, with invisible handwriting guides that reveal each glyph.
 * Requires React only; no font, SVG import, or Motion dependency.
 */
export default function DrawSignature({
  className,
  loop = false,
}: DrawSignatureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const prefix = "jd-signature-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const pen = svg.querySelector<SVGGElement>("[data-pen]");
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const total = JD_STROKES.length + SURNAME.length;
    const strokes: {
      element: SVGPathElement;
      finish: SVGRectElement | null;
      length: number;
      scale: number;
      x: number;
      y: number;
      duration: number;
      start: number;
    }[] = [];
    let cursor = 0;

    for (let index = 0; index < total; index++) {
      const element = svg.querySelector<SVGPathElement>(`[data-stroke="${index}"]`);
      if (!element) return;
      const isJD = index < JD_STROKES.length;
      const length = element.getTotalLength();
      const scale = isJD ? JD_SCALE : 1;
      const duration = Math.max(160, (length * scale / SPEED) * 1000);
      const finish = svg.querySelector<SVGRectElement>(`[data-finish="${index}"]`);
      strokes.push({
        element, finish, length, scale,
        x: isJD ? 0 : SURNAME_X,
        y: isJD ? JD_Y : 0,
        duration, start: cursor,
      });
      cursor += duration + LIFT_MS;
    }

    const writingMs = cursor - LIFT_MS;
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    let disposed = false;

    function paint(stroke: (typeof strokes)[number], fraction: number) {
      stroke.element.setAttribute("stroke-dashoffset", String(1 - fraction));
      // The full original outline is retained at the end of every glyph.
      stroke.finish?.setAttribute("opacity", fraction === 1 ? "1" : "0");
    }

    function point(stroke: (typeof strokes)[number], fraction: number) {
      const p = stroke.element.getPointAtLength(stroke.length * fraction);
      return { x: stroke.x + p.x * stroke.scale, y: stroke.y + p.y * stroke.scale };
    }

    function setPen(x: number, y: number, opacity: number) {
      pen?.setAttribute("transform", `translate(${x} ${y})`);
      pen?.setAttribute("opacity", String(opacity));
    }

    function reset() {
      strokes.forEach((s) => paint(s, 0));
      pen?.setAttribute("opacity", "0");
    }

    function complete() {
      strokes.forEach((s) => paint(s, 1));
      pen?.setAttribute("opacity", "0");
    }

    function stop() {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      observer = undefined;
    }

    function start() {
      if (disposed) return;
      reset();
      const startTime = performance.now();
      const cycleMs = writingMs + HOLD_MS;

      function tick(now: number) {
        if (disposed) return;
        const elapsed = now - startTime;
        const t = loop ? elapsed % cycleMs : elapsed;

        if (t >= writingMs) {
          complete();
          if (loop) frame = requestAnimationFrame(tick);
          return;
        }

        let active = -1;
        for (let i = 0; i < strokes.length; i++) {
          const stroke = strokes[i];
          const fraction = Math.max(0, Math.min(1, (t - stroke.start) / stroke.duration));
          paint(stroke, fraction);
          if (t >= stroke.start && t <= stroke.start + stroke.duration) active = i;
        }

        if (active >= 0) {
          const stroke = strokes[active];
          const fraction = Math.max(0, Math.min(1, (t - stroke.start) / stroke.duration));
          const p = point(stroke, fraction);
          setPen(p.x, p.y, 1);
        } else {
          // Lift and glide to the next letter without drawing a stray line.
          const next = strokes.findIndex((stroke) => stroke.start > t);
          if (next > 0) {
            const previous = strokes[next - 1];
            const from = point(previous, 1);
            const to = point(strokes[next], 0);
            const u = Math.max(0, Math.min(1, (t - previous.start - previous.duration) / LIFT_MS));
            const eased = u * u * (3 - 2 * u);
            setPen(
              from.x + (to.x - from.x) * eased,
              from.y + (to.y - from.y) * eased - Math.sin(Math.PI * u) * 3,
              1 - Math.sin(Math.PI * u) * 0.25,
            );
          }
        }
        frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    }

    function configure() {
      stop();
      if (media.matches) {
        complete();
      } else {
        reset();
        // Start on first appearance so a footer signature doesn't finish offscreen.
        if ("IntersectionObserver" in window) {
          observer = new IntersectionObserver((entries) => {
            if (disposed || !entries.some((entry) => entry.isIntersecting)) return;
            observer?.disconnect();
            observer = undefined;
            start();
          }, { threshold: 0.05 });
          if (svg) observer.observe(svg);
        } else {
          start();
        }
      }
    }

    configure();
    media.addEventListener("change", configure);
    return () => {
      disposed = true;
      stop();
      media.removeEventListener("change", configure);
    };
  }, [loop]);

  const maskId = (index: number) => `${prefix}-letter-${index}`;

  return (
    <svg
      ref={svgRef}
      viewBox="-3 -8 322 66"
      xmlns="http://www.w3.org/2000/svg"
      className={["h-auto w-full text-foreground", className].filter(Boolean).join(" ")}
      style={{ overflow: "visible" }}
      role="img"
      aria-label="JD Choudhary signature"
    >
      <defs>
        {SURNAME.map((glyph, index) => (
          <mask
            key={index}
            id={maskId(index)}
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
            x={-10}
            y={-12}
            width={251}
            height={76}
          >
            <path
              data-stroke={JD_STROKES.length + index}
              d={glyph.trace}
              fill="none"
              stroke="white"
              strokeWidth={glyph.brush}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
            />
            <rect
              data-finish={JD_STROKES.length + index}
              x={-10} y={-12} width={251} height={76}
              fill="white" opacity={0}
            />
          </mask>
        ))}
        <linearGradient id={`${prefix}-barrel`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="40%" stopColor="#52525b" />
          <stop offset="65%" stopColor="#27272a" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
      </defs>

      {/* Original monogram curves from signature.tsx. */}
      <g transform={`translate(0 ${JD_Y}) scale(${JD_SCALE})`}>
        {JD_STROKES.map((d, index) => (
          <path
            key={index}
            data-stroke={index}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={INK_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1}
          />
        ))}
      </g>

      {/* Exact TextToSvgComponent outlines, masked letter by letter. */}
      <g transform={`translate(${SURNAME_X} 0)`} fill="currentColor">
        {SURNAME.map((glyph, index) => (
          <path
            key={index}
            d={glyph.outline}
            mask={`url(#${maskId(index)})`}
          />
        ))}
      </g>

      {/* Pen nib is centered on the current writing point. */}
      <g data-pen opacity={0} pointerEvents="none" aria-hidden="true">
        <g transform="rotate(35) scale(0.21)">
          <path d="M0 0 L-12 -35 L12 -35 Z" fill="#a1a1aa" stroke="#52525b" strokeWidth={2} />
          <rect x={-12} y={-145} width={24} height={110} rx={5} fill={`url(#${prefix}-barrel)`} />
          <rect x={-12} y={-42} width={24} height={9} rx={2} fill="#d4d4d8" />
          <path d="M-5 -130 V-55" stroke="#71717a" strokeWidth={3} strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
