import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  type User as FirebaseUser,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { auth } from './firebase';
import { store } from '../models/state';
import type { User } from '../types';

const MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in.',
  'auth/invalid-email': 'That email address doesn’t look right.',
  'auth/weak-password': 'Password needs at least 6 characters.',
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/user-not-found': 'Email or password is incorrect.',
  'auth/wrong-password': 'Email or password is incorrect.',
  'auth/too-many-requests': 'Too many attempts. Wait a minute and try again.',
  'auth/network-request-failed': 'You’re offline. Connect to the internet to sign in.',
  'auth/popup-closed-by-user': 'Sign-in window was closed.',
};

export class AuthService {
  private google = new GoogleAuthProvider();

  constructor() {
    onAuthStateChanged(auth, (fbUser) => {
      store.set({ user: fbUser ? this.toUser(fbUser) : null, authReady: true });
    });
  }

  async signUp(name: string, email: string, password: string): Promise<void> {
    this.requireOnline();
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name) {
      await updateProfile(cred.user, { displayName: name });
      store.set({ user: this.toUser(cred.user) });
    }
  }

  async logIn(email: string, password: string): Promise<void> {
    this.requireOnline();
    await signInWithEmailAndPassword(auth, email, password);
  }

  async withGoogle(): Promise<void> {
    this.requireOnline();
    await signInWithPopup(auth, this.google);
  }

  logOut(): Promise<void> {
    return signOut(auth);
  }

  static message(err: unknown): string {
    if (err instanceof FirebaseError) return MESSAGES[err.code] ?? 'Something went wrong. Please try again.';
    if (err instanceof Error) return err.message;
    return 'Something went wrong. Please try again.';
  }

  private requireOnline() {
    if (store.get().connection === 'offline') {
      throw new Error('You’re offline. Connect to the internet to sign in.');
    }
  }

  private toUser(u: FirebaseUser): User {
    return { uid: u.uid, email: u.email, name: u.displayName };
  }
}
