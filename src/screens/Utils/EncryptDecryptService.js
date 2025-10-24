import 'react-native-get-random-values';
import CryptoJS from 'crypto-js';

const secretKey = 'hostelManagementEncryptDecrypt12'; // Replace with your own secret key
const keySize = 256;
const ivSize = 128;

// Function to encrypt data
function encrypt(data) {
  const salt = CryptoJS.lib.WordArray.random(16);
  const keyBytes = CryptoJS.PBKDF2(secretKey, salt, {
    keySize: keySize / 32,
    iterations: 100
  });
  const iv = CryptoJS.lib.WordArray.random(ivSize / 8);

  // Encrypt the data using AES with the specified key and mode
  const encrypted = CryptoJS.AES.encrypt(data.toString(), keyBytes, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  
  // Concatenate the salt and IV with the encrypted data
  const encryptedData = CryptoJS.enc.Base64.stringify(salt.concat(iv).concat(encrypted.ciphertext));
  return replaceUrlUnsafeCharacters(encryptedData);
}

function replaceUrlUnsafeCharacters(base64) {
  return base64.replace(/\//g, '_');
}
// Function to decrypt data
function decrypt(encryptedData) {
  const replacedData = decryptUrlUnsafeCharacters(encryptedData);
  const ciphertext = CryptoJS.enc.Base64.parse(replacedData);
  const salt = CryptoJS.lib.WordArray.create(ciphertext.words.slice(0, 4));
  const iv = CryptoJS.lib.WordArray.create(ciphertext.words.slice(4, 8));
  const encryptedCiphertext = CryptoJS.lib.WordArray.create(ciphertext.words.slice(8));

  // Derive the key using PBKDF2 with the same specifications
  const keyBytes = CryptoJS.PBKDF2(secretKey, salt, {
    keySize: keySize / 32,
    iterations: 100
  });

  // Decrypt the ciphertext using AES with the derived key and mode
  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: encryptedCiphertext },
    keyBytes,
    {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }
  );

  // Return the decrypted data as a string
  return decrypted.toString(CryptoJS.enc.Utf8);
}

function decryptUrlUnsafeCharacters(encryptedData) {
  return encryptedData.replace(/_/g, '/');
}

export { encrypt, decrypt };


