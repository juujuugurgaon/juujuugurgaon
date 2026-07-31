import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID || "bigfishventure-b9a97",
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL || "firebase-adminsdk-fbsvc@bigfishventure-b9a97.iam.gserviceaccount.com",
      privateKey: (process.env.FIREBASE_PRIVATE_KEY || `-----BEGIN PRIVATE KEY-----\nMIIEuwIBADANBgkqhkiG9w0BAQEFAASCBKUwggShAgEAAoIBAQDLkmljwQk9CRTe\nkMprWqpgBI1TfRR4313MFzfN1YuRSzrmwm7d+TN6NE2GjXneYsGLY8oENwstPIka\nqADXp8/kfAtydpCOZ1+ep5ENUYWT5RPsG6KeF/cw6lCMmgOT+jMHIDNxUBtegy0T\nNL/wucXfXbam5MHzitVnNNjkB0LxFMCxYvmpLRYnEcFJplE1aGzrSETHPqq1GOJY\n5sYsL15h2dVvh9TbFll3eGvz0PIGu5NdbglU+khSP8poVKWIloRU7JKfE7ZIw1xD\nvRHFlLLax88vaJWfhHBu2aB9sWlZ9xOOx3Y6bvuXZfM5hcNkQuXnLxmj9KPJE2C4\nEBwpNJWzAgMBAAECggEAAIwqZXda6fBx6eyqTaRqHjqpK/s/NT/ASAg+WraSMDGW\nAV6/tIVmQ6UUGeatYLN6OtpHdNFQA/uqO0UwaDDhfO2zJepUybwyPeiZM4rm/RJP\nUyQLnttd6TwJKuRxSTiaQGYfGyphl2WeH4079/3H68u+ECeEScKZ1SLUUXE45BHm\nDd6+JMRcK04RIYwyUSYzF60GRCV8dfn+XoSOlvA3Z/1Y3pYmsGLJVFReHUSMoO2i\n+QL4wbhyjM1U6/yx7dVFJo/pQgwFHXtMoXY4EncQbG/DB+Gxpvy4AOIpOVcXeCZN\nsvVP4k/zs6ZfARpiTzQ+Z/qD7wPtbKkcNYiEdBjy4QKBgQD2ohZ4W13eG+nj8gHT\nt9YcUEGmKG8CKKhH8hdv8TlEuFNSQPXn0FipjoMhl9pPiDcQr4yjusHbkQsC9/td\nhRjNhXYH8Z3nMzJ14sby2oYUmKTWSQDE0lgchwa+0hLROMAEoNE00bu3zIgkkvdt\nvcYp77Oi1asrrowLCQdpm0Fd7QKBgQDTTahF/FPcve92G57gnoQFdUnmHjPcEG1j\n00MT9jVPMk6oEivDyj586NE1ZOAg7d27QCn2my68qJdbyvNaB8Ckdse/N2qh6fl/\nzYZKE22R0Mcu3ThGUtS3b7fPB7lNta8lG+/NxFbgD+RoyCunYuBA30suGHYkwaSq\n6/IPYtxOHwJ/cLejjV40iE45lvQD4b8jG82SM15HXbU3M6pxC7gzdDTJ383QlSGj\nY9q+E5xTKgYXJIkWvb2c27xuS+0J9LPfog5c40SJ5iB/72C1jEhS/xbEPyseLtXz\nbxZG/u8DqptFJthYxMsV/+p6Tjzc2ErjRkdG0iTVFiGv31tBCALs3QKBgQC4cvmI\n3hJ2hnYZq1Ks0LJ98Txo28R5PP3APhI3wpwWXdu7auE5L7oMX08AROZA2GLNqdz3\nn87UcHZvcmGrHUlURztl94HlhNB+d3HaB8uFlbHJfuI4wOVemu7gkeV3qDkTM6fI\/rK3NCg2L0Wr/+uxtTlzK3c17rNHYF8Ufz/AEQKBgHFYhxIbfZi8xkHo2DKQD202\n5qxHgoW1LnDGM771KSya6T1hKqFIR23nHWpGN3HwBvujKmVI+QHvh7yvB4k/U9kg\n8mQonNC/IAb4CRcnxNRYg/8jwitZiZvCxmOmdNSfI7K0xQaz62whhdw4iXdOI+qm\n+Umw5iz4S4l1H/4PsUA7\n-----END PRIVATE KEY-----`).replace(/\\n/g, '\n'),
    }),
  });
}

export const db = admin.firestore();