import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#11111A',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: 24,
  },
  brand: {
    color: '#F9F7FC',
    fontSize: 25,
    fontWeight: '900',
  },
  subtitle: {
    color: '#A6A4B5',
    fontSize: 12,
    marginTop: 7,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    padding: 20,
    borderRadius: 22,
    backgroundColor: '#1B1A27',
    borderWidth: 1,
    borderColor: '#302E3D',
  },
  modeSwitch: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
    backgroundColor: '#11111A',
  },
  modeButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 42,
    borderRadius: 9,
  },
  modeButtonActive: {
    backgroundColor: '#F6C96B',
  },
  modeText: {
    color: '#B6B3C3',
    fontSize: 12,
    fontWeight: '700',
  },
  modeTextActive: {
    color: '#292338',
  },
  formTitle: {
    color: '#F9F7FC',
    fontSize: 22,
    fontWeight: '900',
    marginTop: 23,
  },
  formSubtitle: {
    color: '#A6A4B5',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
    marginBottom: 15,
  },
  field: {
    marginTop: 12,
  },
  fieldLabel: {
    color: '#D7D6EA',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 7,
  },
  input: {
    minHeight: 48,
    paddingHorizontal: 13,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#393746',
    backgroundColor: '#11111A',
    color: '#F9F7FC',
    fontSize: 13,
  },
  showPasswordButton: {
    alignSelf: 'flex-end',
    minHeight: 38,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  showPasswordText: {
    color: '#F6C96B',
    fontSize: 11,
    fontWeight: '700',
  },
  error: {
    color: '#FF9C9C',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 12,
  },
  submitButton: {
    minHeight: 49,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#F6C96B',
    marginTop: 19,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#292338',
    fontSize: 13,
    fontWeight: '900',
  },
  profileScroll: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 43,
    paddingBottom: 32,
  },
  profileEyebrow: {
    color: '#F6C96B',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.6,
  },
  profileTitle: {
    color: '#F9F7FC',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 8,
    marginBottom: 20,
  },
  profileCard: {
    padding: 19,
    borderRadius: 18,
    backgroundColor: '#1B1A27',
    borderWidth: 1,
    borderColor: '#292735',
  },
  avatarPicker: {
    width: 104,
    height: 104,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 52,
    overflow: 'hidden',
    backgroundColor: '#302E43',
  },
  profileAvatar: {
    width: '100%',
    height: '100%',
  },
  avatarFallback: {
    color: '#F6C96B',
    fontSize: 39,
    fontWeight: '900',
  },
  photoButton: {
    alignSelf: 'center',
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  photoButtonText: {
    color: '#F6C96B',
    fontSize: 12,
    fontWeight: '800',
  },
  profileDivider: {
    height: 1,
    backgroundColor: '#302E3D',
    marginVertical: 8,
  },
  profileField: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#302E3D',
  },
  profileLabel: {
    color: '#8E8C9D',
    fontSize: 10,
    fontWeight: '700',
  },
  profileValue: {
    color: '#F9F7FC',
    fontSize: 14,
    marginTop: 5,
  },
  signOutButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#5E383C',
    marginTop: 18,
  },
  signOutText: {
    color: '#FF9C9C',
    fontSize: 12,
    fontWeight: '800',
  },
});

export default styles;
