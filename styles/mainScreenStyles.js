import { StyleSheet } from 'react-native';

export const posterColorStyle = (color) => ({ backgroundColor: color });

const styles = StyleSheet.create({
  "screen": {
    "backgroundColor": "#11111A",
    "flex": 1
  },
  "favoriteErrorNotice": {
    "flexDirection": "row",
    "alignItems": "center",
    "justifyContent": "space-between",
    "gap": 10,
    "paddingHorizontal": 14,
    "paddingVertical": 8,
    "backgroundColor": "#3B252B"
  },
  "favoriteErrorText": {
    "flex": 1,
    "color": "#FFB5B5",
    "fontSize": 10
  },
  "favoriteRetryText": {
    "color": "#A78BFA",
    "fontSize": 10,
    "fontWeight": "800"
  },
  "scroll": {
    "paddingTop": 28,
    "paddingBottom": 24
  },
  "topbar": {
    "flexDirection": "row",
    "justifyContent": "space-between",
    "alignItems": "center",
    "paddingHorizontal": 24
  },
  "brand": {
    "color": "#FAF8FF",
    "fontSize": 22,
    "fontWeight": "800",
    "marginTop": 3,
    "letterSpacing": -0.5
  },
  "brandDot": {
    "color": "#A78BFA"
  },
  "avatar": {
    "width": 42,
    "height": 42,
    "borderRadius": 15,
    "backgroundColor": "#302E43",
    "alignItems": "center",
    "justifyContent": "center"
  },
  "avatarText": {
    "color": "#A78BFA",
    "fontWeight": "800",
    "fontSize": 17
  },
  "avatarPhoto": {
    "width": "100%",
    "height": "100%",
    "borderRadius": 15
  },
  "welcomeRow": {
    "marginTop": 32,
    "marginBottom": 21,
    "paddingHorizontal": 24
  },
  "welcomeCopy": {
    "flex": 1
  },
  "welcomeTitle": {
    "color": "#F9F7FC",
    "fontSize": 25,
    "lineHeight": 31,
    "fontWeight": "800",
    "letterSpacing": -0.6
  },
  "welcomeSubtitle": {
    "color": "#A6A4B5",
    "fontSize": 12,
    "marginTop": 7
  },
  "feature": {
    "height": 208,
    "borderRadius": 23,
    "backgroundColor": "#35366F",
    "overflow": "hidden",
    "justifyContent": "center",
    "marginHorizontal": 20
  },
  "featureGlow": {
    "position": "absolute",
    "width": 220,
    "height": 220,
    "borderRadius": 110,
    "backgroundColor": "#6969B2",
    "opacity": 0.32,
    "right": -38,
    "top": -71
  },
  "featureText": {
    "zIndex": 2,
    "width": "66%",
    "paddingVertical": 18,
    "paddingLeft": 18
  },
  "pill": {
    "alignSelf": "flex-start",
    "backgroundColor": "#7C3AED",
    "borderRadius": 6,
    "paddingHorizontal": 9,
    "paddingVertical": 5
  },
  "pillText": {
    "color": "#FFFFFF",
    "fontSize": 8,
    "fontWeight": "900",
    "letterSpacing": 1
  },
  "featureTitle": {
    "color": "#FFFDF8",
    "fontSize": 25,
    "lineHeight": 28,
    "fontWeight": "900",
    "marginTop": 12
  },
  "featureDescription": {
    "color": "#D7D6EA",
    "fontSize": 10,
    "lineHeight": 15,
    "marginTop": 6,
    "maxWidth": 170
  },
  "featureButton": {
    "backgroundColor": "#F8F5FF",
    "borderRadius": 9,
    "alignSelf": "flex-start",
    "marginTop": 12,
    "paddingHorizontal": 11,
    "paddingVertical": 9
  },
  "featureButtonText": {
    "color": "#28263C",
    "fontWeight": "800",
    "fontSize": 10
  },
  "featureArt": {
    "position": "absolute",
    "right": -12,
    "bottom": -5
  },
  "bannerDots": {
    "flexDirection": "row",
    "justifyContent": "center",
    "alignItems": "center",
    "gap": 7,
    "marginTop": 10
  },
  "bannerDot": {
    "width": 8,
    "height": 8,
    "borderRadius": 4,
    "borderWidth": 1,
    "borderColor": "#A78BFA",
    "backgroundColor": "transparent"
  },
  "bannerDotActive": {
    "backgroundColor": "#A78BFA"
  },
  "sectionHeading": {
    "marginTop": 27,
    "marginBottom": 14,
    "flexDirection": "row",
    "alignItems": "center",
    "justifyContent": "space-between",
    "paddingHorizontal": 24
  },
  "sectionTitle": {
    "color": "#F9F7FC",
    "fontSize": 17,
    "fontWeight": "800"
  },
  "sectionHint": {
    "color": "#8E8C9D",
    "fontSize": 10,
    "marginTop": 4
  },
  "categories": {
    "gap": 8,
    "paddingHorizontal": 20
  },
  "category": {
    "borderRadius": 20,
    "backgroundColor": "#1D1C29",
    "borderWidth": 1,
    "borderColor": "#2B2938",
    "paddingHorizontal": 17,
    "paddingVertical": 10
  },
  "categoryActive": {
    "backgroundColor": "#7C3AED",
    "borderColor": "#7C3AED"
  },
  "categoryText": {
    "color": "#B6B3C3",
    "fontSize": 11,
    "fontWeight": "700"
  },
  "categoryTextActive": {
    "color": "#FFFFFF"
  },
  "seeAll": {
    "color": "#A78BFA",
    "fontSize": 10,
    "fontWeight": "700"
  },
  "cards": {
    "gap": 13,
    "paddingHorizontal": 20
  },
  "pickCard": {
    "width": 146
  },
  "poster": {
    "height": 153,
    "borderRadius": 15,
    "overflow": "hidden",
    "justifyContent": "flex-end"
  },
  "posterGlow": {
    "position": "absolute",
    "width": 100,
    "height": 100,
    "borderRadius": 50,
    "backgroundColor": "#FFE2A2",
    "opacity": 0.22,
    "right": -16,
    "top": 5
  },
  "posterArt": {
    "position": "absolute",
    "left": 0,
    "top": 0
  },
  "pickGenre": {
    "color": "#A6A4B5",
    "fontSize": 8,
    "fontWeight": "800",
    "letterSpacing": 0.8,
    "marginTop": 9
  },
  "pickTitle": {
    "color": "#F9F7FC",
    "fontSize": 13,
    "fontWeight": "800",
    "marginTop": 4
  },
  "bottomBar": {
    "height": 67,
    "paddingBottom": 7,
    "backgroundColor": "#171621",
    "borderTopWidth": 1,
    "borderTopColor": "#292735",
    "flexDirection": "row",
    "justifyContent": "space-around",
    "alignItems": "center"
  },
  "tab": {
    "alignItems": "center",
    "justifyContent": "center",
    "minWidth": 60
  },
  "tabIcon": {
    "color": "#777586",
    "fontSize": 18,
    "height": 24
  },
  "bottomAvatar": {
    "width": 24,
    "height": 24,
    "borderRadius": 12,
    "overflow": "hidden",
    "alignItems": "center",
    "justifyContent": "center",
    "backgroundColor": "#302E43",
    "borderWidth": 1.5,
    "borderColor": "transparent"
  },
  "bottomAvatarActive": {
    "borderColor": "#A78BFA"
  },
  "bottomAvatarImage": {
    "width": "100%",
    "height": "100%"
  },
  "bottomAvatarText": {
    "color": "#A78BFA",
    "fontSize": 10,
    "fontWeight": "800"
  },
  "tabLabel": {
    "color": "#777586",
    "fontSize": 8,
    "fontWeight": "600",
    "marginTop": 2
  },
  "tabActive": {
    "color": "#A78BFA"
  },
  "subPage": {
    "flexGrow": 1,
    "paddingTop": 43,
    "paddingBottom": 28,
    "paddingHorizontal": 22
  },
  "pageEyebrow": {
    "color": "#A78BFA",
    "fontSize": 9,
    "fontWeight": "900",
    "letterSpacing": 1.6
  },
  "pageTitle": {
    "color": "#F9F7FC",
    "fontSize": 29,
    "fontWeight": "900",
    "marginTop": 8
  },
  "pageDescription": {
    "color": "#A6A4B5",
    "fontSize": 12,
    "marginTop": 6,
    "marginBottom": 24
  },
  "searchBox": {
    "minHeight": 52,
    "borderRadius": 14,
    "backgroundColor": "#1D1C29",
    "borderWidth": 1,
    "borderColor": "#302E3D",
    "flexDirection": "row",
    "alignItems": "center",
    "paddingHorizontal": 14
  },
  "searchIcon": {
    "color": "#A78BFA",
    "fontSize": 24,
    "marginRight": 9
  },
  "searchInput": {
    "color": "#F9F7FC",
    "fontSize": 12,
    "flex": 1,
    "paddingVertical": 12
  },
  "filterHeading": {
    "marginTop": 24,
    "marginBottom": 12
  },
  "filterTitle": {
    "color": "#F9F7FC",
    "fontSize": 14,
    "fontWeight": "800"
  },
  "filterHint": {
    "color": "#8E8C9D",
    "fontSize": 10,
    "marginTop": 4
  },
  "searchCategories": {
    "gap": 9,
    "paddingBottom": 2
  },
  "searchFilterChip": {
    "height": 40,
    "width": 90,
    "borderRadius": 14,
    "borderWidth": 1,
    "borderColor": "#353342",
    "backgroundColor": "#1D1C29",
    "alignItems": "center",
    "justifyContent": "center"
  },
  "searchFilterChipActive": {
    "backgroundColor": "#7C3AED",
    "borderColor": "#7C3AED"
  },
  "searchFilterText": {
    "color": "#B6B3C3",
    "fontSize": 11,
    "lineHeight": 16,
    "fontWeight": "700",
    "textAlign": "center"
  },
  "searchFilterTextActive": {
    "color": "#FFFFFF"
  },
  "clearSearch": {
    "color": "#A6A4B5",
    "fontSize": 22,
    "paddingHorizontal": 4
  },
  "resultHeading": {
    "color": "#A6A4B5",
    "fontSize": 9,
    "fontWeight": "800",
    "letterSpacing": 1.3,
    "marginTop": 27,
    "marginBottom": 13
  },
  "searchResults": {
    "gap": 12
  },
  "resultCard": {
    "flexDirection": "row",
    "alignItems": "center",
    "paddingTop": 9,
    "paddingRight": 9,
    "paddingBottom": 9,
    "paddingLeft": 9,
    "borderRadius": 16,
    "backgroundColor": "#1B1A27",
    "borderWidth": 1,
    "borderColor": "#292735"
  },
  "resultPoster": {
    "width": 62,
    "height": 72,
    "borderRadius": 10,
    "overflow": "hidden"
  },
  "resultInfo": {
    "flex": 1,
    "paddingHorizontal": 12
  },
  "resultGenre": {
    "color": "#9A98A8",
    "fontSize": 8,
    "fontWeight": "700",
    "letterSpacing": 0.5,
    "marginTop": 6
  },
  "resultSave": {
    "width": 34,
    "height": 34,
    "borderRadius": 12,
    "backgroundColor": "#302E43",
    "alignItems": "center",
    "justifyContent": "center",
    "marginRight": 3
  },
  "resultSaveText": {
    "color": "#A78BFA",
    "fontSize": 20,
    "fontWeight": "700"
  },
  "emptyState": {
    "minHeight": 270,
    "alignItems": "center",
    "justifyContent": "center",
    "flex": 1,
    "paddingHorizontal": 24
  },
  "emptyIcon": {
    "color": "#A78BFA",
    "fontSize": 38,
    "marginBottom": 12
  },
  "emptyTitle": {
    "color": "#F9F7FC",
    "fontSize": 17,
    "fontWeight": "800",
    "textAlign": "center"
  },
  "emptyDescription": {
    "color": "#A6A4B5",
    "fontSize": 11,
    "lineHeight": 17,
    "textAlign": "center",
    "marginTop": 7,
    "maxWidth": 250
  },
  "browseButton": {
    "backgroundColor": "#7C3AED",
    "borderRadius": 12,
    "marginTop": 19,
    "paddingHorizontal": 17,
    "paddingVertical": 11
  },
  "browseButtonText": {
    "color": "#FFFFFF",
    "fontSize": 11,
    "fontWeight": "800"
  },
  "listEntry": {
    "flexDirection": "row",
    "alignItems": "center",
    "paddingTop": 10,
    "paddingRight": 10,
    "paddingBottom": 10,
    "paddingLeft": 10,
    "borderRadius": 16,
    "backgroundColor": "#1B1A27",
    "borderWidth": 1,
    "borderColor": "#292735",
    "marginTop": 3
  },
  "savedEntries": {
    "gap": 12
  },
  "listPoster": {
    "width": 78,
    "height": 92,
    "borderRadius": 11,
    "overflow": "hidden"
  },
  "listInfo": {
    "flex": 1,
    "paddingHorizontal": 13
  },
  "savedLabel": {
    "color": "#85D6A3",
    "fontSize": 8,
    "fontWeight": "800",
    "letterSpacing": 0.8,
    "marginTop": 12
  },
  "removeButton": {
    "width": 32,
    "height": 32,
    "borderRadius": 11,
    "backgroundColor": "#302E43",
    "alignItems": "center",
    "justifyContent": "center"
  },
  "removeButtonText": {
    "color": "#C6C3D2",
    "fontSize": 21
  },
  "mangaBanner": {
    "minHeight": 154,
    "borderRadius": 19,
    "overflow": "hidden",
    "backgroundColor": "#39345F",
    "flexDirection": "row",
    "alignItems": "center",
    "marginBottom": 18,
    "paddingHorizontal": 17
  },
  "mangaBannerText": {
    "flex": 1
  },
  "mangaBannerTag": {
    "color": "#A78BFA",
    "fontSize": 8,
    "fontWeight": "900",
    "letterSpacing": 1.1
  },
  "mangaBannerTitle": {
    "color": "#FFFDF8",
    "fontSize": 20,
    "lineHeight": 24,
    "fontWeight": "900",
    "marginTop": 9
  },
  "mangaBannerCaption": {
    "color": "#D7D6EA",
    "fontSize": 9,
    "marginTop": 7
  },
  "mangaBook": {
    "width": 84,
    "height": 116,
    "backgroundColor": "#E9C78A",
    "borderRadius": 5,
    "borderLeftWidth": 6,
    "borderLeftColor": "#BD9B68",
    "alignItems": "center",
    "justifyContent": "center",
    "transform": [
      {
        "rotate": "6deg"
      }
    ],
    "elevation": 5
  },
  "mangaBookMark": {
    "color": "#282338",
    "fontSize": 45,
    "fontWeight": "900"
  },
  "mangaBookLabel": {
    "color": "#282338",
    "fontSize": 8,
    "fontWeight": "900",
    "letterSpacing": 2,
    "marginTop": 3
  },
  "mangaSearchBox": {
    "minHeight": 50,
    "borderRadius": 14,
    "backgroundColor": "#1D1C29",
    "borderWidth": 1,
    "borderColor": "#302E3D",
    "flexDirection": "row",
    "alignItems": "center",
    "paddingHorizontal": 14
  },
  "mangaStatus": {
    "color": "#85D6A3",
    "fontSize": 8,
    "fontWeight": "700",
    "marginTop": 7
  },
  "reader": {
    "flex": 1
  },
  "readerBack": {
    "alignSelf": "flex-start",
    "marginBottom": 30
  },
  "readerBackText": {
    "color": "#A78BFA",
    "fontSize": 12,
    "fontWeight": "700"
  },
  "mangaPage": {
    "backgroundColor": "#F4F0E7",
    "borderRadius": 7,
    "paddingTop": 12,
    "paddingRight": 12,
    "paddingBottom": 12,
    "paddingLeft": 12,
    "minHeight": 350,
    "borderWidth": 1,
    "borderColor": "#D5CFC1"
  },
  "mangaPanel": {
    "minHeight": 105,
    "backgroundColor": "#D7D2C7",
    "borderWidth": 2,
    "borderColor": "#292733",
    "alignItems": "center",
    "justifyContent": "center",
    "overflow": "hidden",
    "flex": 1
  },
  "mangaPanelLarge": {
    "minHeight": 205,
    "marginBottom": 9,
    "backgroundColor": "#B8B8C5"
  },
  "mangaPanelSecond": {
    "backgroundColor": "#E4DFD4",
    "paddingTop": 8,
    "paddingRight": 8,
    "paddingBottom": 8,
    "paddingLeft": 8
  },
  "mangaPanelRow": {
    "flexDirection": "row",
    "gap": 9,
    "minHeight": 105
  },
  "panelSun": {
    "color": "#EEE4C6",
    "fontSize": 86,
    "position": "absolute",
    "top": 2
  },
  "panelMountain": {
    "color": "#575665",
    "fontSize": 32,
    "marginTop": 42
  },
  "panelCharacter": {
    "color": "#252431",
    "fontSize": 55,
    "fontWeight": "900"
  },
  "panelCaption": {
    "color": "#272532",
    "fontSize": 10,
    "fontWeight": "800",
    "textAlign": "center",
    "lineHeight": 15
  },
  "pageNumber": {
    "alignSelf": "flex-end",
    "color": "#34313B",
    "fontSize": 9,
    "marginTop": 8
  },
  "readerControls": {
    "flexDirection": "row",
    "justifyContent": "space-between",
    "marginTop": 18
  },
  "readerButton": {
    "backgroundColor": "#7C3AED",
    "borderRadius": 11,
    "paddingHorizontal": 16,
    "paddingVertical": 11
  },
  "readerButtonDisabled": {
    "opacity": 0.4
  },
  "readerButtonText": {
    "color": "#FFFFFF",
    "fontSize": 10,
    "fontWeight": "800"
  }
});

export default styles;
