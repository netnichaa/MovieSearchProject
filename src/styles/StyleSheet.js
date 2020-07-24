import {StyleSheet, Dimensions} from 'react-native';

const page = StyleSheet.create({
  padding: {
    padding: 10,
  },
  column: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  center_column: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingTop: Math.round(Dimensions.get('window').height) / 3,
  },
  row: {
    flexDirection: 'row',
    padding: 10,
  },
  stretch_row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-between',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderBottomColor: 'grey',
    borderBottomWidth: 0.5,
    paddingBottom: 20,
  },
  history_card: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderBottomColor: 'grey',
    borderBottomWidth: 0.5,
    padding: 10,
  },
  image: {
    width: 100,
    height: 150,
    resizeMode: 'contain',
  },
  imageOnScreen: {
    width: Math.round(Dimensions.get('window').width),
    height: 300,
    resizeMode: 'contain',
  },
  data: {
    flexDirection: 'column',
    flex: 1,
    paddingLeft: 10,
  },
  fav_button: {
    alignSelf: 'center',
    paddingEnd: 20,
  },
});

const contentPadding = 10;
const fontPadding = 5;

export const font = StyleSheet.create({
  bold: {
    fontWeight: 'bold',
    fontSize: 18,
    alignSelf: 'flex-start',
    paddingBottom: fontPadding,
  },
  body: {
    fontWeight: 'normal',
    fontSize: 15,
    alignSelf: 'flex-start',
    paddingBottom: fontPadding,
  },
  footnote: {
    fontWeight: 'normal',
    fontSize: 15,
    alignSelf: 'flex-start',
    color: 'grey',
    paddingBottom: fontPadding,
  },
  content_bold: {
    paddingTop: contentPadding,
    fontWeight: 'bold',
    fontSize: 20,
    alignSelf: 'flex-start',
    paddingBottom: contentPadding,
  },
  content_body: {
    fontWeight: 'normal',
    fontSize: 16,
    alignSelf: 'flex-start',
    paddingBottom: contentPadding,
  },
  error: {
    fontSize: 20,
    color: 'grey',
    fontStyle: 'italic',
  },
  fav_button: {
    fontWeight: '500',
    fontSize: 20,
    color: 'goldenrod'
  },
  unfav_button: {
    fontWeight: '500',
    fontSize: 20,
    color: 'lightgray'
  },
});

export const input = StyleSheet.create({
  default: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 0.5,
    flex: 1,
    padding: 10,
    borderRadius: 10,
  },
});

export default page;
