// Réglages du site, à mettre à jour à chaque nouvelle version de l'app.
// L'accueil et l'invitation proposent l'App Store sur iPhone et, en attendant Google Play, l'APK Android.
//
// L'APK est hébergé dans les releases GitHub du dépôt du site : les liens expo.dev/artifacts expirent
// 14 jours après le build (offre gratuite d'EAS) et l'APK (~107 Mo) dépasse la limite de 100 Mo d'un
// fichier du dépôt. Le lien « latest » sert toujours la dernière release. Nouvelle version : créer une
// release (tag android-x.y.z, ni pré-version ni brouillon) avec le fichier cuvee-masquee.apk, puis
// mettre à jour `version` ci-dessous et republier le site.
window.CUVEE = {
  version: '1.0.0',
  apkAndroid: 'https://github.com/AnthonyLatorre28/cuvee-masquee-site/releases/latest/download/cuvee-masquee.apk',
  appStore: 'https://apps.apple.com/fr/app/cuvee-masquee/id6842494563',
};
