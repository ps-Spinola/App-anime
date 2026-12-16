import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Polygon, Rect, Stop } from 'react-native-svg';

function PathBlocks() {
  const blocks = [
    [0, 584], [144, 584], [288, 584], [72, 628], [216, 628],
    [0, 672], [144, 672], [288, 672], [72, 716], [216, 716],
  ];

  return (
    <>
      {blocks.map(([x, y], index) => (
        <Rect key={index} x={x} y={y} width="72" height="44" fill="#684832" />
      ))}
    </>
  );
}

export default function PixelWorld() {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      viewBox="0 0 360 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <Rect width="360" height="800" fill="#F3A66F" />
      <Rect width="360" height="250" fill="#F6C58A" />
      <Rect x="247" y="117" width="42" height="42" fill="#FFE2A0" />
      <Rect y="276" width="360" height="145" fill="#F7B978" />
      <Polygon points="0,346 75,272 129,326 207,221 281,308 360,242 360,444 0,444" fill="#BE826A" />
      <Polygon points="0,417 58,378 101,404 164,357 212,396 282,345 360,391 360,562 0,562" fill="#668B59" />
      <Polygon points="0,477 72,440 135,468 204,423 257,459 315,430 360,449 360,584 0,584" fill="#507A4C" />
      <Rect y="550" width="360" height="250" fill="#78A85C" />
      <Rect y="550" width="360" height="34" fill="#6C9A52" />
      <Rect y="584" width="360" height="216" fill="#79563B" />
      <PathBlocks />
      <Rect x="22" y="510" width="42" height="42" fill="#7DAF5E" />
      <Rect x="64" y="468" width="42" height="42" fill="#7DAF5E" />
      <Rect x="106" y="510" width="42" height="42" fill="#7DAF5E" />
      <Rect x="258" y="493" width="42" height="42" fill="#7DAF5E" />
      <Rect x="300" y="451" width="42" height="42" fill="#7DAF5E" />
      <Rect x="78" y="510" width="13" height="62" fill="#71523A" />
      <Rect x="314" y="493" width="13" height="65" fill="#71523A" />
      <Defs>
        <LinearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#101820" stopOpacity="0.20" />
          <Stop offset="0.52" stopColor="#101820" stopOpacity="0.10" />
          <Stop offset="1" stopColor="#101820" stopOpacity="0.82" />
        </LinearGradient>
      </Defs>
      <Rect width="360" height="800" fill="url(#shade)" />
    </Svg>
  );
}
