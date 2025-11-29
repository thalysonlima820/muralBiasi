import CryptoJS from 'crypto-js';

const Descriptografar = () => {
    const decryptionKey = CryptoJS.enc.Hex.parse(
        CryptoJS.SHA256('Ze57RLY¨dMGr2Vh9QV0GS5ifcQQr88wJ3OvfiGfaxssJ3tGCc6').toString()
    );

    const fixedIv = CryptoJS.enc.Utf8.parse('1234567890abcdef');

    function decrypt(encryptedData: string): string {
        try {
            // Valida se o dado é hexadecimal
            if (!/^[A-Fa-f0-9]+$/.test(encryptedData)) {
                throw new Error('Dado criptografado não está no formato hexadecimal.');
            }

            // Converte o dado criptografado de hexadecimal para WordArray
            const encryptedWordArray = CryptoJS.enc.Hex.parse(encryptedData);

            // Cria manualmente o CipherParams para descriptografia
            const cipherParams = CryptoJS.lib.CipherParams.create({
                ciphertext: encryptedWordArray,
            });

            // Realiza a descriptografia
            const decrypted = CryptoJS.AES.decrypt(cipherParams, decryptionKey, {
                iv: fixedIv,
                mode: CryptoJS.mode.CBC,
                padding: CryptoJS.pad.Pkcs7,
            });

            // Converte para string UTF-8
            const result = decrypted.toString(CryptoJS.enc.Utf8);
            if (!result) throw new Error('Dado descriptografado é nulo ou inválido.');
            return result;
        } catch (error) {
            console.error('Erro ao descriptografar:', error);
            return '';
        }
    }


    const safeDecrypt = (data: string | undefined): string => {
        try {
            if (!data) {
                console.warn('Dado ausente ou indefinido.');
                return '';
            }
            const decrypted = decrypt(data);
            if (!decrypted) console.warn('Dado descriptografado vazio.');
            return decrypted;
        } catch (error) {
            console.error('Erro no safeDecrypt:', error);
            return '';
        }
    };

    return { decrypt, safeDecrypt};
};

export default Descriptografar;
