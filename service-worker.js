/**
 * Welcome to your Workbox-powered service worker!
 *
 * You'll need to register this file in your web app and you should
 * disable HTTP caching for this file too.
 * See https://goo.gl/nhQhGp
 *
 * The rest of the code is auto-generated. Please don't update this file
 * directly; instead, make changes to your Workbox build configuration
 * and re-run your build process.
 * See https://goo.gl/2aRDsh
 */

importScripts("https://storage.googleapis.com/workbox-cdn/releases/4.3.1/workbox-sw.js");

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/**
 * The workboxSW.precacheAndRoute() method efficiently caches and responds to
 * requests for URLs in the manifest.
 * See https://goo.gl/S9QRab
 */
self.__precacheManifest = [
  {
    "url": "1.5.x/advanced/change-email-template.html",
    "revision": "4f95afd2d6fa9a2ee1ed0a14c09eb300"
  },
  {
    "url": "1.5.x/advanced/create-payment-method.html",
    "revision": "f141471dc79886bfbb68a7617cfeebd6"
  },
  {
    "url": "1.5.x/advanced/create-product-type.html",
    "revision": "e356087052b7c8658d5389a7722e0588"
  },
  {
    "url": "1.5.x/advanced/create-shipping-method.html",
    "revision": "7d981ffaa3f8fd4b8a55585cf7f29fd1"
  },
  {
    "url": "1.5.x/advanced/events.html",
    "revision": "4728eb9837f576ee8c664865072cac9e"
  },
  {
    "url": "1.5.x/advanced/helpers.html",
    "revision": "f29afe74ce2fc1cb40199d54ef967896"
  },
  {
    "url": "1.5.x/advanced/index.html",
    "revision": "015e17efc484d83e3615de88880ec881"
  },
  {
    "url": "1.5.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "5cafc7608aed15ad087a3f0c25f37115"
  },
  {
    "url": "1.5.x/advanced/override-core-model.html",
    "revision": "68c7e5a9b41fbe38583441bed4f91f0b"
  },
  {
    "url": "1.5.x/advanced/render-event.html",
    "revision": "a432420fe1249fbf0d0ad6f662cf5489"
  },
  {
    "url": "1.5.x/advanced/security-practice.html",
    "revision": "4ffd03039c90438162a8a99cf6fd17d7"
  },
  {
    "url": "1.5.x/architecture/frontend.html",
    "revision": "679ad9596e19157dc3d18fcfa54811bb"
  },
  {
    "url": "1.5.x/architecture/index.html",
    "revision": "48cfdbe7dd55d4dd96d7b0467c1bf13a"
  },
  {
    "url": "1.5.x/architecture/modular-design.html",
    "revision": "1a3700dd0c04964af0c46d76596ac53b"
  },
  {
    "url": "1.5.x/architecture/packages.html",
    "revision": "b30f342abad9daccd7eb9915e1399295"
  },
  {
    "url": "1.5.x/architecture/performance.html",
    "revision": "a7712153428786fb7043bba9e07988b0"
  },
  {
    "url": "1.5.x/architecture/repository-pattern.html",
    "revision": "86ca3268126ef281a3262e83f6b00770"
  },
  {
    "url": "1.5.x/architecture/theme.html",
    "revision": "3ad9f1367af4967f1c0bec2b4af229be"
  },
  {
    "url": "1.5.x/deploy/index.html",
    "revision": "eacbba6463cbc7fdf1259b21a4a8f31f"
  },
  {
    "url": "1.5.x/introduction/docker.html",
    "revision": "0279a48f6931d0ba6c5a1022a9cc53f7"
  },
  {
    "url": "1.5.x/introduction/index.html",
    "revision": "a8290aed73f96c75afc38dede329f166"
  },
  {
    "url": "1.5.x/introduction/installation.html",
    "revision": "930a7534dd60099834f9f7211813c434"
  },
  {
    "url": "1.5.x/introduction/requirements.html",
    "revision": "6cdf320b747738abffb966579472cdec"
  },
  {
    "url": "1.5.x/packages/add-menu-in-admin.html",
    "revision": "530ffcd3a743ac34e1600913e92edcf4"
  },
  {
    "url": "1.5.x/packages/assets.html",
    "revision": "fed512729e1d9c2a9217c4aff88536d2"
  },
  {
    "url": "1.5.x/packages/controllers.html",
    "revision": "ee617783e84c1004d5550f054b640fcf"
  },
  {
    "url": "1.5.x/packages/create-acl.html",
    "revision": "b126174562c2bd5c64b0c115b59af096"
  },
  {
    "url": "1.5.x/packages/create-custom-configuration.html",
    "revision": "1c19c31b67255c48cb44b7a47f70ae6f"
  },
  {
    "url": "1.5.x/packages/create-migrations.html",
    "revision": "c0b1e61d02581d18bd365ea14e1519dc"
  },
  {
    "url": "1.5.x/packages/create-models.html",
    "revision": "cc23eb9fd005a92083c949b5848ea9fd"
  },
  {
    "url": "1.5.x/packages/create-package.html",
    "revision": "2ec5302ccfee7a12dc3409541d68847e"
  },
  {
    "url": "1.5.x/packages/customize-hompepage-menu.html",
    "revision": "809f01d98bd6929486e6db55948b3673"
  },
  {
    "url": "1.5.x/packages/datagrid.html",
    "revision": "2f66b3fd54d988ae389234c782b21d91"
  },
  {
    "url": "1.5.x/packages/index.html",
    "revision": "9cc1d3384333cdc639f303a48fe1c44f"
  },
  {
    "url": "1.5.x/packages/layouts.html",
    "revision": "1ff12dae69a9241ed50bf363fd140040"
  },
  {
    "url": "1.5.x/packages/localization.html",
    "revision": "5f52f5633f5662dd157a5286c9e68c1a"
  },
  {
    "url": "1.5.x/packages/routes.html",
    "revision": "ed0aa500f1f72800efcf405cf84eab21"
  },
  {
    "url": "1.5.x/packages/store-data-through-repositories.html",
    "revision": "28ef840f730349b68f986ca3f6e06809"
  },
  {
    "url": "1.5.x/packages/validation.html",
    "revision": "913aa8e0e058e035f923b96f5d07c6b2"
  },
  {
    "url": "1.5.x/packages/views.html",
    "revision": "e128107c9e4c9a9743ee871e8d3152c6"
  },
  {
    "url": "1.5.x/prologue/contribution-guide.html",
    "revision": "c99f5136e3a800b53e9866090b708ed2"
  },
  {
    "url": "1.5.x/prologue/index.html",
    "revision": "bfd35718a21e5938f3d81f218e960c0c"
  },
  {
    "url": "1.5.x/prologue/upgrade-guide.html",
    "revision": "bba44edf2695bac205bed3c571640f3a"
  },
  {
    "url": "1.5.x/themes/create-admin-theme.html",
    "revision": "811b7933297386521b440279d1e75725"
  },
  {
    "url": "1.5.x/themes/create-theme.html",
    "revision": "d015bd22d1981ab460faefdd0a3b0c1a"
  },
  {
    "url": "1.5.x/themes/index.html",
    "revision": "18af2772bed596b026cfe37b48f7d283"
  },
  {
    "url": "1.5.x/themes/integrate-image-search-in-theme.html",
    "revision": "9532b48974855485534efeda2b6583ec"
  },
  {
    "url": "1.5.x/themes/notification.html",
    "revision": "cf9cb4a11a2a54e4e3effdecdc5d4844"
  },
  {
    "url": "1.x/admin-theme/index.html",
    "revision": "025c72f2fecaeac276ada5be0a171ddf"
  },
  {
    "url": "1.x/admin-theme/notification.html",
    "revision": "0a938126e7553b53575d4396c610b410"
  },
  {
    "url": "1.x/advanced/create-payment-method.html",
    "revision": "d8d1aae188b7611d02f89517b6d62bb6"
  },
  {
    "url": "1.x/advanced/create-product-type.html",
    "revision": "b062b6501f8507909a7016b4fac297c4"
  },
  {
    "url": "1.x/advanced/create-shipping-method.html",
    "revision": "1298860b8815c8e03d0d480bd17a2613"
  },
  {
    "url": "1.x/advanced/datagrid.html",
    "revision": "3d036dff6a5396ce3dfe62a1dee74e76"
  },
  {
    "url": "1.x/advanced/events.html",
    "revision": "7ba7d2c00633caa8246678aaf0bfce1f"
  },
  {
    "url": "1.x/advanced/helpers.html",
    "revision": "7bf59ddc70d2d50271f91603f49768f2"
  },
  {
    "url": "1.x/advanced/index.html",
    "revision": "fc18444ec592fdb6a09a0df0dab9e70b"
  },
  {
    "url": "1.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "6d40dfcfb03f6b48734237ef8eed6387"
  },
  {
    "url": "1.x/advanced/override-core-model.html",
    "revision": "91a34c14c7078fc43c7ec2c8d0ce6cf3"
  },
  {
    "url": "1.x/advanced/render-event.html",
    "revision": "8c06fb42370cac41f1cb95c94e9aed86"
  },
  {
    "url": "1.x/advanced/security-practice.html",
    "revision": "070218ab806322ea943437390e3d3cf0"
  },
  {
    "url": "1.x/api/addresses.html",
    "revision": "1b9f4f1840c19b506f5ed4d5ce14d6a1"
  },
  {
    "url": "1.x/api/attribute-families.html",
    "revision": "daa92700fe337fb24748bb21736a50bb"
  },
  {
    "url": "1.x/api/attributes.html",
    "revision": "470e9538b7db902491b36ff337935463"
  },
  {
    "url": "1.x/api/cart.html",
    "revision": "c276c290c4dbfb94ed3f57c1c9d38fff"
  },
  {
    "url": "1.x/api/categories.html",
    "revision": "a524249fbfc09407bbcf2eba7939961c"
  },
  {
    "url": "1.x/api/customers.html",
    "revision": "4151d955170a52173788fc362f4d4935"
  },
  {
    "url": "1.x/api/explanation.html",
    "revision": "9e415a1860bd76ef7a121d23fe0d67b5"
  },
  {
    "url": "1.x/api/getting-started-with-the-api.html",
    "revision": "78807c1c2f401f3a031c7eea77e8d64e"
  },
  {
    "url": "1.x/api/index.html",
    "revision": "b7c9854d6c00f80b651b5882b73dce5d"
  },
  {
    "url": "1.x/api/invoices.html",
    "revision": "d81852c51fa4d13c0f2d4d17e158bc79"
  },
  {
    "url": "1.x/api/locales.html",
    "revision": "6eb837db8957802140ed9b7cce66acbb"
  },
  {
    "url": "1.x/api/orders.html",
    "revision": "f97e3dad68923fcb30d06791acbff5d5"
  },
  {
    "url": "1.x/api/products.html",
    "revision": "a975f96473201424e961ac87e9c42ba9"
  },
  {
    "url": "1.x/api/reviews.html",
    "revision": "51cce1ef6444203e73b55721af8c092d"
  },
  {
    "url": "1.x/api/shipments.html",
    "revision": "2dc8ffa70a8f2bbd3ce50b536e6af65e"
  },
  {
    "url": "1.x/api/transactions.html",
    "revision": "41dd1549c86391e9a92dcf19d179ef48"
  },
  {
    "url": "1.x/api/wishlists.html",
    "revision": "0f3b32e84087bba000f01057c9e7a7e8"
  },
  {
    "url": "1.x/deploy/index.html",
    "revision": "42f266bdf5c23e53e95dd69ec597e892"
  },
  {
    "url": "1.x/graphql-admin-api/attribute-families.html",
    "revision": "bd4e516f8c1b63b551246fa5827cfbde"
  },
  {
    "url": "1.x/graphql-admin-api/attribute-groups.html",
    "revision": "6038d9b0a9c61b18bdd295c6bccdf2b8"
  },
  {
    "url": "1.x/graphql-admin-api/attributes.html",
    "revision": "0d8b7a57d063a3060a5350e98f7f902c"
  },
  {
    "url": "1.x/graphql-admin-api/categories.html",
    "revision": "7fb1693bee78529d586ff2e92f345efb"
  },
  {
    "url": "1.x/graphql-admin-api/cms.html",
    "revision": "9778ea216ef80ed321390f5d673a75d1"
  },
  {
    "url": "1.x/graphql-admin-api/customers.html",
    "revision": "7375ec0dbc886c2e2f525d6c886ea6f2"
  },
  {
    "url": "1.x/graphql-admin-api/explanation.html",
    "revision": "f0e79bc2842243c844cb393705fe07bf"
  },
  {
    "url": "1.x/graphql-admin-api/getting-started-with-the-api.html",
    "revision": "92a3157b26e47cbbcc774dcc9ff190b6"
  },
  {
    "url": "1.x/graphql-admin-api/index.html",
    "revision": "c8d8ecdb0d6a7693b8cbc6af20e2121d"
  },
  {
    "url": "1.x/graphql-admin-api/installation.html",
    "revision": "cae7097587e9ad5458d85033e9e09d67"
  },
  {
    "url": "1.x/graphql-admin-api/products.html",
    "revision": "0c1bfd1d43c4873c0e7d7ffbc34a953f"
  },
  {
    "url": "1.x/graphql-admin-api/promotions.html",
    "revision": "8fc4393c68db72f5e4c7ef33be1dca69"
  },
  {
    "url": "1.x/graphql-admin-api/sales.html",
    "revision": "ab82c1eae75cf7a9d9ea5f54e01f914f"
  },
  {
    "url": "1.x/graphql-admin-api/settings.html",
    "revision": "255c04f665d8afef6cf710b01cbc9832"
  },
  {
    "url": "1.x/graphql-admin-api/velocity.html",
    "revision": "e5e0ffe9d91d7c516b2922313b9cdd5f"
  },
  {
    "url": "1.x/graphql-shop-api/addresses.html",
    "revision": "b85b83972f13535be8b674972e95219e"
  },
  {
    "url": "1.x/graphql-shop-api/cart.html",
    "revision": "b052a249e3aca56caac8d3b4981c5413"
  },
  {
    "url": "1.x/graphql-shop-api/checkout.html",
    "revision": "10bb0583a9725b4dbf3b15b3423c9b19"
  },
  {
    "url": "1.x/graphql-shop-api/compare.html",
    "revision": "e3098fb4aaa28947a77bae0554389866"
  },
  {
    "url": "1.x/graphql-shop-api/downloadable-links.html",
    "revision": "ae51784cd4b649e6e123ef049e17d778"
  },
  {
    "url": "1.x/graphql-shop-api/getting-started-with-the-api.html",
    "revision": "79ca9b07029bca52002f506efaa0784d"
  },
  {
    "url": "1.x/graphql-shop-api/homepage.html",
    "revision": "00f3f03396c9c539ff50c453732a4bad"
  },
  {
    "url": "1.x/graphql-shop-api/index.html",
    "revision": "32aadde8be1a7f29b25445a44e16b1e8"
  },
  {
    "url": "1.x/graphql-shop-api/orders.html",
    "revision": "1a4200f619b3c04f093fe25f6b26a48a"
  },
  {
    "url": "1.x/graphql-shop-api/reviews.html",
    "revision": "15552224245915a49cc0f16d1ca662bc"
  },
  {
    "url": "1.x/graphql-shop-api/wishlists.html",
    "revision": "6909fe5f98fe82af0474490260850302"
  },
  {
    "url": "1.x/introduction/docker.html",
    "revision": "c55dcea0cf09f3fbffa47061d3733ad1"
  },
  {
    "url": "1.x/introduction/index.html",
    "revision": "525613832dc8c4407bee0be3dbb2ed30"
  },
  {
    "url": "1.x/introduction/installation.html",
    "revision": "aaee55f997fb6dbc2e24e45d2e4ae1dc"
  },
  {
    "url": "1.x/introduction/requirements.html",
    "revision": "010dff37ebd2287f1fd81af519ad6726"
  },
  {
    "url": "1.x/introduction/upgrade-to-latest-bagisto.html",
    "revision": "f5aedc9df0f8393eb7a20fddbc20c808"
  },
  {
    "url": "1.x/packages/add-menu-in-admin.html",
    "revision": "40f7c8ebb20159b6ed3b1b4c5b5674b3"
  },
  {
    "url": "1.x/packages/create-acl.html",
    "revision": "ce3c85f58725c9a9469bd3bbc5aaf9ff"
  },
  {
    "url": "1.x/packages/create-custom-configuration.html",
    "revision": "58411d6e63e1b16e787dc7ab25f9174b"
  },
  {
    "url": "1.x/packages/create-migrations.html",
    "revision": "dc13457acc263b8937937b6f994ae768"
  },
  {
    "url": "1.x/packages/create-models.html",
    "revision": "9ee73e78b1ef2f8d47c49569c7361f64"
  },
  {
    "url": "1.x/packages/create-package.html",
    "revision": "8ce6aae87fecc465fd206f82bced4582"
  },
  {
    "url": "1.x/packages/index.html",
    "revision": "8731d1a2c1b32d8f998835c93e73d096"
  },
  {
    "url": "1.x/packages/store-data-through-repositories.html",
    "revision": "382203abfcf705afd12b7c8d6eb62f8d"
  },
  {
    "url": "1.x/themes/change-email-template.html",
    "revision": "c96a3ad81ad75e81cce75967d0d654e7"
  },
  {
    "url": "1.x/themes/create-admin-theme.html",
    "revision": "17217dea5b8623683b1bb02e2d0e5ed5"
  },
  {
    "url": "1.x/themes/create-theme.html",
    "revision": "1709f53d1500e5ab0db1dce49b68aced"
  },
  {
    "url": "1.x/themes/customize-hompepage-menu.html",
    "revision": "169b3453d9d66f0adf5589effadee696"
  },
  {
    "url": "1.x/themes/index.html",
    "revision": "aa9fa77311cb729b78960a97df853a08"
  },
  {
    "url": "1.x/themes/integrate-image-search-in-theme.html",
    "revision": "f8b52c665754b7080f155e7b9ed5ab66"
  },
  {
    "url": "1.x/themes/tracer.html",
    "revision": "2c367f598b281054665695290b2b4d2b"
  },
  {
    "url": "1.x/translations/change-the-language-of-error-validations-on-your-store.html",
    "revision": "aa76472ea2bced5d18e04b72a1d4d642"
  },
  {
    "url": "1.x/translations/index.html",
    "revision": "250de35be5bf484156c7dd3a81a438f3"
  },
  {
    "url": "1.x/translations/translation-based-on-locale.html",
    "revision": "fbc36a61d2601579835499c8d55d4cc2"
  },
  {
    "url": "1.x/user-guides/cart-catalog-rule.html",
    "revision": "5fa94f1cf310e86f95d74c88b51673d4"
  },
  {
    "url": "1.x/user-guides/cart-rule.html",
    "revision": "a1c986ed9c2038ced2f0b7ed50cd4dec"
  },
  {
    "url": "1.x/user-guides/index.html",
    "revision": "30151f9c2e1089f8692d7343e81bf3cb"
  },
  {
    "url": "1.x/user-guides/social-auth.html",
    "revision": "4fa5a9ba23fcce058abffcf4c4892d5d"
  },
  {
    "url": "1.x/user-guides/tax-rates.html",
    "revision": "475c13fe3aff0ce159066bfc274c18ba"
  },
  {
    "url": "2.x/advanced/change-email-template.html",
    "revision": "62ceb21ccc48b875cf0427b9623b8546"
  },
  {
    "url": "2.x/advanced/create-payment-method.html",
    "revision": "934519d3d42836cc5ec9e2667d77c205"
  },
  {
    "url": "2.x/advanced/create-product-type.html",
    "revision": "4a62d5b13df3af3886f3fc2e3c833c1f"
  },
  {
    "url": "2.x/advanced/create-shipping-method.html",
    "revision": "2f8d20138f59006f939f787f12f5857f"
  },
  {
    "url": "2.x/advanced/events.html",
    "revision": "d259b9509c19c630e28465d88f0caf4c"
  },
  {
    "url": "2.x/advanced/helpers.html",
    "revision": "8413f6c903eb66345823efe177750b9a"
  },
  {
    "url": "2.x/advanced/index.html",
    "revision": "0bac8b29418a1b333e064a9460edae8e"
  },
  {
    "url": "2.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "78d293be735984a4b8e3ffe054c3501c"
  },
  {
    "url": "2.x/advanced/override-core-model.html",
    "revision": "0cab1bff8794c610c210d204efd17304"
  },
  {
    "url": "2.x/advanced/render-event.html",
    "revision": "443f61a640f270702a139f1334fd6bb6"
  },
  {
    "url": "2.x/advanced/security-practice.html",
    "revision": "5e1b6ed1f6b6ef0b2b36c0c9d39f510b"
  },
  {
    "url": "2.x/architecture/frontend.html",
    "revision": "e2064a2d75e334975d796c73cd35fce7"
  },
  {
    "url": "2.x/architecture/index.html",
    "revision": "6a167efc43a6ee11272e0d6d0efce38f"
  },
  {
    "url": "2.x/architecture/modular-design.html",
    "revision": "1ecb68752daac90c729c8826a9645d8c"
  },
  {
    "url": "2.x/architecture/packages.html",
    "revision": "666829dd5f143b5b72248eb4854309f0"
  },
  {
    "url": "2.x/architecture/performance.html",
    "revision": "6dd5f0d378637b93fadbb05a261cb544"
  },
  {
    "url": "2.x/architecture/repository-pattern.html",
    "revision": "68f4949f79f956ff6caf2c9f25370f29"
  },
  {
    "url": "2.x/architecture/theme.html",
    "revision": "1471ba07c33c73c66889fd7bd7b37f21"
  },
  {
    "url": "2.x/deploy/index.html",
    "revision": "c7b831452636b43aaa7749b54acc233c"
  },
  {
    "url": "2.x/introduction/docker.html",
    "revision": "d8870a1b2b38c6a8d3a421d91bed4e6b"
  },
  {
    "url": "2.x/introduction/index.html",
    "revision": "1e027f981e4bb1606c12c1a6fd7ff91c"
  },
  {
    "url": "2.x/introduction/installation.html",
    "revision": "ed86023f7944f36366b60a0b5bebbae1"
  },
  {
    "url": "2.x/introduction/requirements.html",
    "revision": "b6fa68bdf2a570a2f8d8ed5e0b72b13f"
  },
  {
    "url": "2.x/packages/add-menu-in-admin.html",
    "revision": "d5af2c760911c5e17554fc48cfc19394"
  },
  {
    "url": "2.x/packages/assets.html",
    "revision": "9f3f56684bb992adf09da02b5b983339"
  },
  {
    "url": "2.x/packages/blade-components.html",
    "revision": "94175d5501bbb766888ebd560a52e7c7"
  },
  {
    "url": "2.x/packages/controllers.html",
    "revision": "a21530495060f9bc5a232e719dc75cd2"
  },
  {
    "url": "2.x/packages/create-acl.html",
    "revision": "47168528533d7ecda7a088a1d1d36a9e"
  },
  {
    "url": "2.x/packages/create-custom-configuration.html",
    "revision": "bff23bea69af79298dc6fcdfcd881339"
  },
  {
    "url": "2.x/packages/create-migrations.html",
    "revision": "da5e20ff9577d2062affea12d1ba04c7"
  },
  {
    "url": "2.x/packages/create-models.html",
    "revision": "c7e178571092fb2e8061ae7f3a95625b"
  },
  {
    "url": "2.x/packages/create-package.html",
    "revision": "cf690ba98a91398d054e2edf1ed0a8e9"
  },
  {
    "url": "2.x/packages/customize-hompepage-menu.html",
    "revision": "8080df0a7ccc4e4d553dd619477206a9"
  },
  {
    "url": "2.x/packages/datagrid.html",
    "revision": "813112c2006c6e61cc9e0838f0443e2a"
  },
  {
    "url": "2.x/packages/index.html",
    "revision": "8266d3099f5bc8a6685152079964ce6b"
  },
  {
    "url": "2.x/packages/layouts.html",
    "revision": "4933a7bfe3bec95c2e9f88e4a98bd5ba"
  },
  {
    "url": "2.x/packages/localization.html",
    "revision": "4b8682b6b6c3379e2464cb0720b35e97"
  },
  {
    "url": "2.x/packages/routes.html",
    "revision": "eafcd28869e36c2dd10bb503a253bf6b"
  },
  {
    "url": "2.x/packages/store-data-through-repositories.html",
    "revision": "9eaccdf6c2346001e6a599c56ebc3b03"
  },
  {
    "url": "2.x/packages/validation.html",
    "revision": "6b4d93a9e05b73da501c3bb5d6cdf4f3"
  },
  {
    "url": "2.x/packages/views.html",
    "revision": "a7108a70086b526ec290058fe01b6957"
  },
  {
    "url": "2.x/prologue/contribution-guide.html",
    "revision": "61d2dbfd3a65b429f2b850bb7e4d13a6"
  },
  {
    "url": "2.x/prologue/index.html",
    "revision": "4c4d550917536b73b65769ce01580ff9"
  },
  {
    "url": "2.x/prologue/upgrade-guide.html",
    "revision": "8630489f72901d88093284e2a73a40e4"
  },
  {
    "url": "2.x/themes/create-admin-theme.html",
    "revision": "23b7bc153d11ebe9336c21092327ac3f"
  },
  {
    "url": "2.x/themes/create-theme.html",
    "revision": "88de014b3d9890e371478c9f1c1cf26f"
  },
  {
    "url": "2.x/themes/index.html",
    "revision": "174937cf432490c0c38b0b9fd1f11df3"
  },
  {
    "url": "2.x/themes/integrate-image-search-in-theme.html",
    "revision": "4da1bb29a9b7fed7525ad68a0d62a606"
  },
  {
    "url": "2.x/themes/notification.html",
    "revision": "e3623a9146211cb1a1a7dc8ad4e0313e"
  },
  {
    "url": "404.html",
    "revision": "542590a5541285466c94696cb1bb55eb"
  },
  {
    "url": "assets/css/0.styles.74cf57b0.css",
    "revision": "3940e9ec40b59a4daa7a4d21e3df65d0"
  },
  {
    "url": "assets/img/add-locale-bagisto.b2e2cfb9.png",
    "revision": "b2e2cfb94cf27c4c873e38113fa70aaf"
  },
  {
    "url": "assets/img/admin_social_auth.1f906bf7.png",
    "revision": "1f906bf7aaadd3d1ffa9d1f2a1ecb564"
  },
  {
    "url": "assets/img/admin-acl-output.33cbb854.png",
    "revision": "33cbb8542307d97dce7e411f4e1ffee2"
  },
  {
    "url": "assets/img/admin-acl-output.b7cd765b.png",
    "revision": "b7cd765baa91a55b5ff4ade2c59b7e02"
  },
  {
    "url": "assets/img/admin-acl-output.b9cf7d8a.png",
    "revision": "b9cf7d8af9f9610def53593fc0d1fb27"
  },
  {
    "url": "assets/img/admin-custom-config-output.ad6536ab.png",
    "revision": "ad6536ab0b05048c23992f08943b6d1d"
  },
  {
    "url": "assets/img/admin-menu-output.1be77665.png",
    "revision": "1be776656f2461337df0f451f917bfb2"
  },
  {
    "url": "assets/img/admin-menu-output.a5949c80.png",
    "revision": "a5949c80bf47f4a37c0f8d330f1f139c"
  },
  {
    "url": "assets/img/admin-menu-output.e3a46672.png",
    "revision": "e3a46672e908470e27c372a14cce3d59"
  },
  {
    "url": "assets/img/arrabic-attribute.4d7a4275.png",
    "revision": "4d7a4275690cfe606cdb2f1babf87cc5"
  },
  {
    "url": "assets/img/bagisto_add_info.78af382e.jpg",
    "revision": "78af382e00c5ed610f08e7dcb25de296"
  },
  {
    "url": "assets/img/bagisto_attribute.a6fc572b.jpg",
    "revision": "a6fc572b5095c9086b4b9594c7627dbb"
  },
  {
    "url": "assets/img/bagisto_cart_add.63562e08.jpg",
    "revision": "63562e08b02018b7b6a8826f9bb124f6"
  },
  {
    "url": "assets/img/bagisto_cart_guest.d853001d.jpg",
    "revision": "d853001da175e958725f6cf956e31e84"
  },
  {
    "url": "assets/img/bagisto_cart_remove_item.3b5df823.jpg",
    "revision": "3b5df82328f5369892e46b182c1fb326"
  },
  {
    "url": "assets/img/bagisto_cart_update.3b860220.jpg",
    "revision": "3b860220a366af90e600fd35c087d67b"
  },
  {
    "url": "assets/img/bagisto_cart.3cc30a8b.jpg",
    "revision": "3cc30a8be1ec377e6a4aa9c4bb1cc4d5"
  },
  {
    "url": "assets/img/bagisto_config_attr.83af48dd.jpg",
    "revision": "83af48ddf4fc985007f39acec9cc37e3"
  },
  {
    "url": "assets/img/bagisto_config.325d4e50.jpg",
    "revision": "325d4e50a5fd49d4ec8a9c447f21a6e6"
  },
  {
    "url": "assets/img/bagisto_move_to_wishlist.092fc8ae.jpg",
    "revision": "092fc8ae6b7ce543f91fcbcb840ebd82"
  },
  {
    "url": "assets/img/bagisto_orders_id.47d67a0d.jpg",
    "revision": "47d67a0d48c7eb4471788608a266ebd0"
  },
  {
    "url": "assets/img/bagisto_orders_no_pag.eb8fd609.jpg",
    "revision": "eb8fd6090b445f1a375c41d22bdb9405"
  },
  {
    "url": "assets/img/bagisto_prod_color.54846a87.jpg",
    "revision": "54846a878f4e58126066ca83a1f698e4"
  },
  {
    "url": "assets/img/bagisto_prod_price_config.1c3285d1.jpg",
    "revision": "1c3285d10a818abb2dca20a777b79258"
  },
  {
    "url": "assets/img/bagisto_prod_price_simple.78ef8f5a.jpg",
    "revision": "78ef8f5ac73bae616e5e0794dfeb7f42"
  },
  {
    "url": "assets/img/bagisto_prod_size.2fdc1d32.jpg",
    "revision": "2fdc1d32ecc5200a7a65d99b44e600fb"
  },
  {
    "url": "assets/img/bagisto_save_address.633cf573.jpg",
    "revision": "633cf57391403cf1df62f8dfe80d6661"
  },
  {
    "url": "assets/img/bagisto_save_order.c2fab81f.jpg",
    "revision": "c2fab81f906b0dda24ab128e2100f0e3"
  },
  {
    "url": "assets/img/bagisto_save_payment.99edb31c.jpg",
    "revision": "99edb31ca6dbf31d3261d528d48f120f"
  },
  {
    "url": "assets/img/bagisto_save_shipping.6c8d23d1.jpg",
    "revision": "6c8d23d1f29b3905c0742e6fe9dc2a03"
  },
  {
    "url": "assets/img/bagisto_ship_order_id.367b77a9.jpg",
    "revision": "367b77a9b47802107f443338b7ff1cfe"
  },
  {
    "url": "assets/img/bagisto_shipments.e6134a4b.jpg",
    "revision": "e6134a4b8b604b1756ab3ef108884406"
  },
  {
    "url": "assets/img/bagisto_wishlist_page.de525699.jpg",
    "revision": "de5256999417cca7f6ab7503a5b109d1"
  },
  {
    "url": "assets/img/blog-admin-output.1118ea56.png",
    "revision": "1118ea56b8def41f82b192a76763d2c3"
  },
  {
    "url": "assets/img/blog-package-output.4aced6a8.png",
    "revision": "4aced6a8f0a5f4af90cb3cf52c8ebf2c"
  },
  {
    "url": "assets/img/blog-package-output.e3a46672.png",
    "revision": "e3a46672e908470e27c372a14cce3d59"
  },
  {
    "url": "assets/img/catageory-in-arabic.4b55c745.png",
    "revision": "4b55c745b858c4aac3044fa348caf6a7"
  },
  {
    "url": "assets/img/channel-setting-in-bagisto.a7a72cb5.png",
    "revision": "a7a72cb5af650f7e582f8deae80e4f99"
  },
  {
    "url": "assets/img/custom-config-output-1.c07d16b0.png",
    "revision": "c07d16b059ed84790741caf02577a696"
  },
  {
    "url": "assets/img/custom-config-output-2.0848dc68.png",
    "revision": "0848dc686b4c4767b613f18d95de60bd"
  },
  {
    "url": "assets/img/custom-config-output.8aeb3cff.png",
    "revision": "8aeb3cffe1edc680a288ca3792782d50"
  },
  {
    "url": "assets/img/default-location-calculation-config.ea4a469a.png",
    "revision": "ea4a469a4371daea67d8d9dc060dc002"
  },
  {
    "url": "assets/img/front-end-in-arabic.f7c759e0.png",
    "revision": "f7c759e055265bf9ebd9df156e22c9ab"
  },
  {
    "url": "assets/img/front-end.9aaeb0de.png",
    "revision": "9aaeb0de8e5707aa4afa1845e2fa1f4d"
  },
  {
    "url": "assets/img/github-OAuth-step1.e74d8be1.png",
    "revision": "e74d8be18d45562391def8eabc3f9f05"
  },
  {
    "url": "assets/img/github-OAuth-step3.1c5347e7.png",
    "revision": "1c5347e798d2d4e9f232e821b30a0d71"
  },
  {
    "url": "assets/img/google-OAuth-step1.cdeb34e7.png",
    "revision": "cdeb34e75d4109dc8c732cb2a41f7149"
  },
  {
    "url": "assets/img/google-OAuth-step10.7cf440b2.png",
    "revision": "7cf440b27afcc28b91d0569d0e0574dd"
  },
  {
    "url": "assets/img/google-OAuth-step2.33d3b5d7.png",
    "revision": "33d3b5d7d306652f9ad8145885649684"
  },
  {
    "url": "assets/img/google-OAuth-step3.7cfab527.png",
    "revision": "7cfab527afc801407b13bb1c0080502c"
  },
  {
    "url": "assets/img/google-OAuth-step4.58f07d86.png",
    "revision": "58f07d861b92fdf12e966ef8ec0a2f7d"
  },
  {
    "url": "assets/img/google-OAuth-step6.feabd47b.png",
    "revision": "feabd47b9a5af05843c2bb60b8226e37"
  },
  {
    "url": "assets/img/google-OAuth-step7.21f7d9f6.png",
    "revision": "21f7d9f6ff6babc41c0e032cf963356c"
  },
  {
    "url": "assets/img/google-OAuth-step8.c2178472.png",
    "revision": "c21784723f5897170c0780d4307dbbb1"
  },
  {
    "url": "assets/img/google-OAuth-step9.83e7862b.png",
    "revision": "83e7862bd3d9aa050b4dbd2bded3fec7"
  },
  {
    "url": "assets/img/hello-world-package-output.2f3c248f.png",
    "revision": "2f3c248fcf0bcdb3a497646485084147"
  },
  {
    "url": "assets/img/helloworld-admin-browser-output.58d525cb.png",
    "revision": "58d525cbaf78c5763ac8f557cdd31e9f"
  },
  {
    "url": "assets/img/helloworld-shop-browser-output.036ed5d9.png",
    "revision": "036ed5d98b58f5887a0cde7d6a874bd5"
  },
  {
    "url": "assets/img/installed-elastic-info.46e47fde.png",
    "revision": "46e47fde533d4982324a07b091943503"
  },
  {
    "url": "assets/img/language-changes.a799195d.png",
    "revision": "a799195df5c2def1f7798b6296eb0659"
  },
  {
    "url": "assets/img/limiting-error-messages.5887bc7c.png",
    "revision": "5887bc7c25f56a6e4e03ead32f873720"
  },
  {
    "url": "assets/img/locale-setup.a0047ee5.png",
    "revision": "a0047ee598bf517ca89e565539e444cc"
  },
  {
    "url": "assets/img/locale-trans.eed57105.png",
    "revision": "eed57105bf11bb1ad460c9e09ec9e207"
  },
  {
    "url": "assets/img/locale.b190a2d4.png",
    "revision": "b190a2d4e2ed61a1a75b829f6af4bdcf"
  },
  {
    "url": "assets/img/mail-sample.6aa3d730.png",
    "revision": "6aa3d7304bd852564b76860b7117bdb7"
  },
  {
    "url": "assets/img/product-in-arabic.e634c43f.png",
    "revision": "e634c43ff0331dcf5ff91211017c6f1f"
  },
  {
    "url": "assets/img/product-index.a45ce729.png",
    "revision": "a45ce7297692b3170774154331aa5911"
  },
  {
    "url": "assets/img/product-index.bc0a70c6.png",
    "revision": "bc0a70c6b1ba1b0cd4cd31f3c7f8dfa5"
  },
  {
    "url": "assets/img/search.83621669.svg",
    "revision": "83621669651b9a3d4bf64d1a670ad856"
  },
  {
    "url": "assets/img/translation.96b21cfa.png",
    "revision": "96b21cfa473af2e88086d0ccdebb40e4"
  },
  {
    "url": "assets/js/10.47abe10b.js",
    "revision": "884531af452a9656cd6f437b85c02adf"
  },
  {
    "url": "assets/js/100.0e433e64.js",
    "revision": "221a2bc4c4f93268b21e8b10e6260c09"
  },
  {
    "url": "assets/js/101.0adf040a.js",
    "revision": "a7328bee54476b6df211d45d7fc3e1db"
  },
  {
    "url": "assets/js/102.927c7efa.js",
    "revision": "5edafaff32d076eb63ee99d076848b78"
  },
  {
    "url": "assets/js/103.6d1256d1.js",
    "revision": "49ced826400ed66f00583b5f009eb5e4"
  },
  {
    "url": "assets/js/104.d3585483.js",
    "revision": "a0de0a38f8a63f74a1c7acb2a96958b1"
  },
  {
    "url": "assets/js/105.516742eb.js",
    "revision": "83544141139ab20319cfba1049b2eb55"
  },
  {
    "url": "assets/js/106.1bd5a411.js",
    "revision": "e5221f72a461935c7fda2c558f8ee81d"
  },
  {
    "url": "assets/js/107.1f70b9c7.js",
    "revision": "20bf5a9162db3d0aadfb6d6d0b22452f"
  },
  {
    "url": "assets/js/108.d7b11cda.js",
    "revision": "b2fa613ab01352b0e9e08ff47a7688cd"
  },
  {
    "url": "assets/js/109.0717a0bd.js",
    "revision": "515fdec281007732320ed1ffba112c56"
  },
  {
    "url": "assets/js/11.c33b8c6d.js",
    "revision": "0765ac0970b76b53c2346a2a4d5e2997"
  },
  {
    "url": "assets/js/110.befd8c63.js",
    "revision": "742ba69823dac7c236b424002a8467fb"
  },
  {
    "url": "assets/js/111.7f4a4976.js",
    "revision": "b35bf7aeb6c49b5116c26d07a6aaf308"
  },
  {
    "url": "assets/js/112.bca1589b.js",
    "revision": "e9e4fa51a9571022686fb21f57dbea85"
  },
  {
    "url": "assets/js/113.53a9e427.js",
    "revision": "62cc459ee9c720b8e1ec42d7bf6d0c6b"
  },
  {
    "url": "assets/js/114.e335f75f.js",
    "revision": "33339e64178ef53d88a90e1a38d4a6b0"
  },
  {
    "url": "assets/js/115.9cb4d2ef.js",
    "revision": "0ff4e23de805533675c54dc70a3ccb42"
  },
  {
    "url": "assets/js/116.883ffde7.js",
    "revision": "d840bc408f436c1a5a27453dd47cf28d"
  },
  {
    "url": "assets/js/117.03159b5f.js",
    "revision": "489bafa2e6a477eb38c3ee679c56d034"
  },
  {
    "url": "assets/js/118.87f42b06.js",
    "revision": "a1e6a93b08c668546d8aeda9134687f1"
  },
  {
    "url": "assets/js/119.ac9f754f.js",
    "revision": "3fc1cf212c17a123ca4a349ea955a29b"
  },
  {
    "url": "assets/js/12.dc76d0fd.js",
    "revision": "24c983a8043a8676ac4e5ef0a080ae1c"
  },
  {
    "url": "assets/js/120.20ed91ca.js",
    "revision": "124cdac141e71c6faef32ca2af822790"
  },
  {
    "url": "assets/js/121.d9a8d2bc.js",
    "revision": "d9a8c5fb7e310758ad9960cbb5142264"
  },
  {
    "url": "assets/js/122.e6c44f27.js",
    "revision": "5aebe31ba833792887169c1fc41db779"
  },
  {
    "url": "assets/js/123.80a7ba65.js",
    "revision": "311cc9af3443f856bb0c0c1669abe91b"
  },
  {
    "url": "assets/js/124.6191c9e2.js",
    "revision": "84c086f5785a1460a23fe072a3665e8b"
  },
  {
    "url": "assets/js/125.dedf3340.js",
    "revision": "9c6458a8de2e5aaad79e8a4ded0a6c3a"
  },
  {
    "url": "assets/js/126.5e6375e5.js",
    "revision": "08c206d43c6035753c82772893f2e355"
  },
  {
    "url": "assets/js/127.9a682745.js",
    "revision": "5fd634bd6f77a64eef24c85cade258b7"
  },
  {
    "url": "assets/js/128.faac4047.js",
    "revision": "011f7fca0c3830552f0e2118689d23a4"
  },
  {
    "url": "assets/js/129.5120f627.js",
    "revision": "f9fdda65d55a17d81e7fe1a137c26365"
  },
  {
    "url": "assets/js/13.31a0560d.js",
    "revision": "ea6e92214fa52736f15523075918fc6d"
  },
  {
    "url": "assets/js/130.96612ca5.js",
    "revision": "f1be4dcbf59c389091075b2c9395f2b3"
  },
  {
    "url": "assets/js/131.6fe19cc8.js",
    "revision": "fa48d4507b39e7fc319c6dac7f19b325"
  },
  {
    "url": "assets/js/132.0f9169ce.js",
    "revision": "d17e9a8b8286bd1591f95198b37f328c"
  },
  {
    "url": "assets/js/133.99da6a15.js",
    "revision": "44d23c34de381b3f25f3722251c22aff"
  },
  {
    "url": "assets/js/134.6385b50e.js",
    "revision": "ba6d0fb3710fa6b7b1f8db59a74de049"
  },
  {
    "url": "assets/js/135.2f45a2c3.js",
    "revision": "a4185b767fba59c6198e8f13daea8a23"
  },
  {
    "url": "assets/js/136.f6095e1c.js",
    "revision": "754a1fb84cbc807f2faa72c41e8dba1e"
  },
  {
    "url": "assets/js/137.a839a99e.js",
    "revision": "90c80c9eb52df9ca7911e1e30e77f2e8"
  },
  {
    "url": "assets/js/138.e770e05d.js",
    "revision": "f8e5f95d1e217ba673de61f58fe869fd"
  },
  {
    "url": "assets/js/139.450642a2.js",
    "revision": "193f127be28e49e339971dc86046601f"
  },
  {
    "url": "assets/js/14.ac9791a9.js",
    "revision": "30634899cfb77ff3969601e1f62f50dc"
  },
  {
    "url": "assets/js/140.933212a3.js",
    "revision": "78f0859662d50fbd7d9384db604dd1ae"
  },
  {
    "url": "assets/js/141.e9842d48.js",
    "revision": "64dd0eaafa00514778b0ca5c77c11836"
  },
  {
    "url": "assets/js/142.2ef01bc8.js",
    "revision": "3478eb2b62e5caa130266767b5b6d9d9"
  },
  {
    "url": "assets/js/143.4cff34d1.js",
    "revision": "e632f899bbe314e1e37c3d524db5a502"
  },
  {
    "url": "assets/js/144.fd67b957.js",
    "revision": "daf5ceee1b9fe9030f5dfe3a377158b2"
  },
  {
    "url": "assets/js/145.8a52893c.js",
    "revision": "578bcb4c0dd84b921028a3dbfd058f35"
  },
  {
    "url": "assets/js/146.9a9ba75d.js",
    "revision": "2cf934a6fded60ac0649c438dee5d9e6"
  },
  {
    "url": "assets/js/147.effbb3c4.js",
    "revision": "d9c479df93a46d05c07887e6550400f2"
  },
  {
    "url": "assets/js/148.8ca583f6.js",
    "revision": "9d047fd7882127a3e32567ed4dd42cc5"
  },
  {
    "url": "assets/js/149.f4de497c.js",
    "revision": "4459fe210cbed4177b2ca9a46da1078e"
  },
  {
    "url": "assets/js/15.a6e108a7.js",
    "revision": "5f451d1dbac737e97224d18e0725030f"
  },
  {
    "url": "assets/js/150.de755ad9.js",
    "revision": "689647c3d87483c0a104c371fb54a345"
  },
  {
    "url": "assets/js/151.1de511f8.js",
    "revision": "2c39734cf1828dca4eaed4aae7a04f74"
  },
  {
    "url": "assets/js/152.cb9a4621.js",
    "revision": "a3310e5aac422730f5a27d2555f5d0b6"
  },
  {
    "url": "assets/js/153.c85aaa61.js",
    "revision": "d43acb25582170a5ca2097ae4ae1cabd"
  },
  {
    "url": "assets/js/154.d5afc9ea.js",
    "revision": "aa158b39d4b12b94613adbb6b9d74284"
  },
  {
    "url": "assets/js/155.360582eb.js",
    "revision": "820a992f49c37ab0c0232c20f61fac4e"
  },
  {
    "url": "assets/js/156.7c027654.js",
    "revision": "672bbb19c08fccec040da4f7ccea5cf8"
  },
  {
    "url": "assets/js/157.930f754f.js",
    "revision": "5cd6a0f9ea05fee477fb0c0f08431509"
  },
  {
    "url": "assets/js/158.8f17ac26.js",
    "revision": "ab5221a37166f9d97d98281f0c36f299"
  },
  {
    "url": "assets/js/159.d3167d79.js",
    "revision": "5fba2024b6a2df2e0bc431c134bbef68"
  },
  {
    "url": "assets/js/16.f5bf3695.js",
    "revision": "4e27335ce76784629f64a9c99f477300"
  },
  {
    "url": "assets/js/160.1757f763.js",
    "revision": "d469015ba2083c7c131e1df461401828"
  },
  {
    "url": "assets/js/161.b7bcec74.js",
    "revision": "720622f94cdb58f124b54eb2559280e5"
  },
  {
    "url": "assets/js/162.b94ba949.js",
    "revision": "b64145dfe764ecf9285237725b35476d"
  },
  {
    "url": "assets/js/163.4f897157.js",
    "revision": "3ae96573a1d1f6c188ad1699138bb064"
  },
  {
    "url": "assets/js/164.e8c008a0.js",
    "revision": "5df505ddcdf078fcb8efc8c807e9af9f"
  },
  {
    "url": "assets/js/165.0ed619d1.js",
    "revision": "98b266cf53356f1905718598826bd0ee"
  },
  {
    "url": "assets/js/166.912bb6b7.js",
    "revision": "70b383ff94ebede4d570b709ff64a1c9"
  },
  {
    "url": "assets/js/167.8c62d886.js",
    "revision": "0c99a5c41dd688f170af7b9c04a0eda7"
  },
  {
    "url": "assets/js/168.665e35e9.js",
    "revision": "f4c8f4ec72edac2ce1575ce920ed9866"
  },
  {
    "url": "assets/js/169.650b0c10.js",
    "revision": "ff906c377076d58aa5317304e813f284"
  },
  {
    "url": "assets/js/17.5774822e.js",
    "revision": "60a6b49e978d46b8a3373a74ae4448db"
  },
  {
    "url": "assets/js/170.2916032a.js",
    "revision": "6bdfe5c956a7f27b139d616cfe8bd747"
  },
  {
    "url": "assets/js/171.adc746e4.js",
    "revision": "4165f7b8866fcf1246e47ae29bf4e191"
  },
  {
    "url": "assets/js/172.4ab5b9ee.js",
    "revision": "dfded94ad079ed7086a148cff5de424d"
  },
  {
    "url": "assets/js/173.73ab585b.js",
    "revision": "97a11cc852badefa53e37d5d9e41e656"
  },
  {
    "url": "assets/js/174.6d1648cd.js",
    "revision": "cdbcb002d095e6aa1fbacc2830e3558a"
  },
  {
    "url": "assets/js/175.e7cf9733.js",
    "revision": "dbc5e91a718f7f48c50b7af126b9ac9f"
  },
  {
    "url": "assets/js/176.498e36de.js",
    "revision": "7b6a652d7729cce8dc24cf4c5d90fb48"
  },
  {
    "url": "assets/js/177.91e1c738.js",
    "revision": "ca62a57ca05127c03c8c28dca3ab864f"
  },
  {
    "url": "assets/js/178.724ffd2b.js",
    "revision": "b2c11518e19c20fbd2e7d6668ca30ee6"
  },
  {
    "url": "assets/js/179.5753a577.js",
    "revision": "4fcfc2eb65da936e8215fd335aa9f064"
  },
  {
    "url": "assets/js/18.1f136b1c.js",
    "revision": "426be27d9b9860322da7d9ee463a6cc2"
  },
  {
    "url": "assets/js/180.5a27f652.js",
    "revision": "7a9d2d33405fb2026a07bdfabf16ed9f"
  },
  {
    "url": "assets/js/181.524f3dbc.js",
    "revision": "4375c2043faba9a010ace9811f08cc43"
  },
  {
    "url": "assets/js/182.fe927302.js",
    "revision": "98ec67b4e69b58cdb3b2e15dacc71cb6"
  },
  {
    "url": "assets/js/183.57ad85e4.js",
    "revision": "11a6ff53a82563617130e7ba4f42ca10"
  },
  {
    "url": "assets/js/184.1240a0d9.js",
    "revision": "97466d998cf099e6c39d990d84ac5141"
  },
  {
    "url": "assets/js/185.fcbd302c.js",
    "revision": "53938482b70a976f254b899f99826987"
  },
  {
    "url": "assets/js/186.130752a4.js",
    "revision": "f7cfbd4089ec69b624c9f0edecdf984f"
  },
  {
    "url": "assets/js/187.596d10ca.js",
    "revision": "3cf723ef8355a57703c38018ddfb9289"
  },
  {
    "url": "assets/js/188.26ada386.js",
    "revision": "6c40f70524fa18e95d83045350618381"
  },
  {
    "url": "assets/js/19.df2867fc.js",
    "revision": "e5634229324ae4f21b1fb72c8a098d8f"
  },
  {
    "url": "assets/js/2.618a7ab8.js",
    "revision": "8cfc5729fdfc3aeb28d25156f1286f49"
  },
  {
    "url": "assets/js/20.c45c4087.js",
    "revision": "a66fd37edcbad0ee1cc209dce5cd65f1"
  },
  {
    "url": "assets/js/21.08719b46.js",
    "revision": "92f915726848c39c6dc0083545ab40fe"
  },
  {
    "url": "assets/js/22.e3d781ec.js",
    "revision": "661b4d5ebb390f0b9455c4c1a080f835"
  },
  {
    "url": "assets/js/23.35b35311.js",
    "revision": "611efb886ba7116435df28f81fca050d"
  },
  {
    "url": "assets/js/24.f647471f.js",
    "revision": "a520aecb4b40406dbf187251df771772"
  },
  {
    "url": "assets/js/25.4293cda6.js",
    "revision": "8e765c6ab2bf223f31f26e66698147f0"
  },
  {
    "url": "assets/js/26.87417be2.js",
    "revision": "2ee574d4caa4c1d26e49d3eee68a1ae3"
  },
  {
    "url": "assets/js/27.b87e2e27.js",
    "revision": "f9ddb8e524f683ecce65e13f28e3416e"
  },
  {
    "url": "assets/js/28.17f79b11.js",
    "revision": "32febaf03ddea403c9fc60dbe5cbe5ba"
  },
  {
    "url": "assets/js/29.c03f0f5e.js",
    "revision": "62842943eefe6c758ccf55a3318c0501"
  },
  {
    "url": "assets/js/3.0f988213.js",
    "revision": "5bc7ad553af727d2702e783fbdc99f91"
  },
  {
    "url": "assets/js/30.10241b24.js",
    "revision": "e91d2a5881c1b85e6cca0982c299377a"
  },
  {
    "url": "assets/js/31.a85e58cc.js",
    "revision": "1a2f869581cc45456f068311b3e886fe"
  },
  {
    "url": "assets/js/32.50a83e5c.js",
    "revision": "6d320d243e5af9bf7d97ab016d0267bb"
  },
  {
    "url": "assets/js/33.54e79561.js",
    "revision": "07538c6f5617d95dc48a69d875f6ce8d"
  },
  {
    "url": "assets/js/34.fd76b1c9.js",
    "revision": "66c8127fc284b94727cc853b111df236"
  },
  {
    "url": "assets/js/35.7c97d4f2.js",
    "revision": "1a7a02603fa92094503079b07379f065"
  },
  {
    "url": "assets/js/36.da857de3.js",
    "revision": "60fc33fabcecf2c0760cda845e8d348e"
  },
  {
    "url": "assets/js/37.48ee16c3.js",
    "revision": "b7d3e48abda68e7ba74781956ee1497b"
  },
  {
    "url": "assets/js/38.9e54fcf2.js",
    "revision": "0b0267782964ab5bedce65250d2bf5a5"
  },
  {
    "url": "assets/js/39.58b561a4.js",
    "revision": "3d1bc1f0d2b38dea569dd75a6deb6587"
  },
  {
    "url": "assets/js/4.7c8d444c.js",
    "revision": "31853149c31de5f28646accc171bfe74"
  },
  {
    "url": "assets/js/40.4b33ac9d.js",
    "revision": "d240cd037769f8239893f9c9c8ee9de1"
  },
  {
    "url": "assets/js/41.fdf3576a.js",
    "revision": "47da393015fc5d98717829f3f0e2364f"
  },
  {
    "url": "assets/js/42.4e56fc68.js",
    "revision": "c3a85fad372c5e6e81f09b8110c17dcd"
  },
  {
    "url": "assets/js/43.2f1c937d.js",
    "revision": "abae80eb278517130a3ade429ca493d3"
  },
  {
    "url": "assets/js/44.56cc7446.js",
    "revision": "352f6818c90aee66e05784f801a6d4a9"
  },
  {
    "url": "assets/js/45.f1807bff.js",
    "revision": "c029eaf99e8ce74c94cde30a47a0b129"
  },
  {
    "url": "assets/js/46.9a6f1351.js",
    "revision": "cf81607f6ac54ea81136ff0f785916eb"
  },
  {
    "url": "assets/js/47.3226eedf.js",
    "revision": "11df10f1946a71fca38f68634852e0ea"
  },
  {
    "url": "assets/js/48.f1ae40c8.js",
    "revision": "a83c06f8a986fb6b438055b8fe518b8d"
  },
  {
    "url": "assets/js/49.91235418.js",
    "revision": "122394d17413c37f9fefb5d207b7c6b3"
  },
  {
    "url": "assets/js/5.853b8cb6.js",
    "revision": "7d67b7331b51561bac4d88623ced456d"
  },
  {
    "url": "assets/js/50.83aab505.js",
    "revision": "086b36e5eba7a6ce67278fc5c1549167"
  },
  {
    "url": "assets/js/51.eef46805.js",
    "revision": "7c2c51fd67fdbe1da705cdc70a2a7982"
  },
  {
    "url": "assets/js/52.79355e6d.js",
    "revision": "f0686728fc65f25f6d8d19cc5dc9e2b9"
  },
  {
    "url": "assets/js/53.37b145fb.js",
    "revision": "4ea9b4e544e99689cb9298f5833650f7"
  },
  {
    "url": "assets/js/54.94e0e9d3.js",
    "revision": "13087e10079ca5ac3b9640f60b330497"
  },
  {
    "url": "assets/js/55.6ef0621c.js",
    "revision": "4433d8accc0e70d1a08903c057518414"
  },
  {
    "url": "assets/js/56.ddd788e4.js",
    "revision": "6168caf397502a6200cb96cd057b4ed9"
  },
  {
    "url": "assets/js/57.658658b6.js",
    "revision": "9294a1f0cc6dbc5a56a3297578d99a34"
  },
  {
    "url": "assets/js/58.2f7bc410.js",
    "revision": "40a89a82b8ae52de59ba731c55a8f2b9"
  },
  {
    "url": "assets/js/59.710fe114.js",
    "revision": "116d1123506abb3b1fe18c4cfaa82dd5"
  },
  {
    "url": "assets/js/6.1975e1c7.js",
    "revision": "f59ff2bb110d1d5ee6c75043502f339c"
  },
  {
    "url": "assets/js/60.b34e6339.js",
    "revision": "80c46268b8d15f0a4e7fcf8f9a8101ed"
  },
  {
    "url": "assets/js/61.919e5138.js",
    "revision": "b58c8d26663a3db08d98be39253eda89"
  },
  {
    "url": "assets/js/62.f47193e6.js",
    "revision": "939b1e3252304b1fd75b469993241fe1"
  },
  {
    "url": "assets/js/63.af570ecf.js",
    "revision": "1ee0710d0f794cc8bbd67f466723a1fa"
  },
  {
    "url": "assets/js/64.ccffe906.js",
    "revision": "643fdfe72479dd5732e8c9d4aa0c5849"
  },
  {
    "url": "assets/js/65.dc0e6f5f.js",
    "revision": "898e0ec78bb9e430200039e6dbc4238f"
  },
  {
    "url": "assets/js/66.61419441.js",
    "revision": "f00cd18688e694e916c76aa3716d945d"
  },
  {
    "url": "assets/js/67.330c53b4.js",
    "revision": "7e7b85c79ca6d84c471e19be8088a431"
  },
  {
    "url": "assets/js/68.5e5fcbff.js",
    "revision": "2557a514185895c8938f27ec7b2addff"
  },
  {
    "url": "assets/js/69.28cff7b2.js",
    "revision": "b6b5bbbfe7275966d18f4a93420b46d3"
  },
  {
    "url": "assets/js/7.81cfef70.js",
    "revision": "acea8a1bfbd2888c854d8582fce87cb1"
  },
  {
    "url": "assets/js/70.7cac1002.js",
    "revision": "600e9227ec872a996a853a4a0d6773c0"
  },
  {
    "url": "assets/js/71.fc0a25f0.js",
    "revision": "ddafcf74514d7f2bc7a5931d39236aed"
  },
  {
    "url": "assets/js/72.e3e56d8a.js",
    "revision": "43bee5350b2a9531bf6572d99e23a279"
  },
  {
    "url": "assets/js/73.6dac5b5f.js",
    "revision": "f236cba11a4991ec8451dc55aed4c408"
  },
  {
    "url": "assets/js/74.62879d15.js",
    "revision": "343f5349fc4f903be2bcd43632ba9afb"
  },
  {
    "url": "assets/js/75.9396f685.js",
    "revision": "7872f0da94de9bd84ce4134273ca81d2"
  },
  {
    "url": "assets/js/76.fbdc23f2.js",
    "revision": "576ce1bffc4b2766aefac62731abf252"
  },
  {
    "url": "assets/js/77.64f56c45.js",
    "revision": "91f2ee8fcf1a218646d1c9c6394c9f3a"
  },
  {
    "url": "assets/js/78.eee90cd0.js",
    "revision": "f60ad1175d04b999f8a55f9c7a5c9e2a"
  },
  {
    "url": "assets/js/79.77a3aa9b.js",
    "revision": "b448e64e0f087764bc8c8a94d7d66f33"
  },
  {
    "url": "assets/js/8.434b2a7a.js",
    "revision": "9660ab3403e61840204ebe69ea59a276"
  },
  {
    "url": "assets/js/80.fde4b234.js",
    "revision": "5f6743c9070cd25dc017a22202ff6242"
  },
  {
    "url": "assets/js/81.7bd1f902.js",
    "revision": "e92599895072850174496d1cd3ec6d34"
  },
  {
    "url": "assets/js/82.c03f17f5.js",
    "revision": "c9d3b08594c2fb96d3f06abb6f0b536c"
  },
  {
    "url": "assets/js/83.1453b2b2.js",
    "revision": "03754f4e8f618141027ce29cbfac94aa"
  },
  {
    "url": "assets/js/84.4c502be5.js",
    "revision": "0f7585a24efd2ce7e101558900244561"
  },
  {
    "url": "assets/js/85.869a04e8.js",
    "revision": "c0e2abfba411e3c30c652a38d61c1ae8"
  },
  {
    "url": "assets/js/86.15e4c03f.js",
    "revision": "1a0dfc3a1188dce4a9d25f1c436c9240"
  },
  {
    "url": "assets/js/87.1e0b50ea.js",
    "revision": "621dc8126375338f8b7e57417b85c66c"
  },
  {
    "url": "assets/js/88.728991dd.js",
    "revision": "2c86e57c2826c3d023ce7fbf7e43f75a"
  },
  {
    "url": "assets/js/89.f472d76f.js",
    "revision": "bde59c11dcb6b27aae9b3abf692519e9"
  },
  {
    "url": "assets/js/9.f1137371.js",
    "revision": "4e69556fd6942360b68a07646c88badc"
  },
  {
    "url": "assets/js/90.26980774.js",
    "revision": "adfa61549200c466763cbaf93540da73"
  },
  {
    "url": "assets/js/91.fd42b5e5.js",
    "revision": "54897f58070e87962734fd78757cfdc2"
  },
  {
    "url": "assets/js/92.2312da92.js",
    "revision": "f637bfbfe1204de33c6fa7aa6a6b7baf"
  },
  {
    "url": "assets/js/93.3741b554.js",
    "revision": "3e0525c94c273ce21ca40998d70aa34c"
  },
  {
    "url": "assets/js/94.cd96ac16.js",
    "revision": "241461a045001c0c88e06578a830b6bf"
  },
  {
    "url": "assets/js/95.d2f3016a.js",
    "revision": "03971e01d6bda5d66d2b0d0b16ad556c"
  },
  {
    "url": "assets/js/96.ab3ad32e.js",
    "revision": "35f687bb7412407951d54493fd9c182e"
  },
  {
    "url": "assets/js/97.c039809f.js",
    "revision": "1dec845dac9e95f0cefc35b4376afb56"
  },
  {
    "url": "assets/js/98.acdad685.js",
    "revision": "29728e1f144fc3fec6ca56b5e9ec3712"
  },
  {
    "url": "assets/js/99.1add29d1.js",
    "revision": "706f15d02c417df15b8aa2e05c162a27"
  },
  {
    "url": "assets/js/app.b3582b14.js",
    "revision": "78d430cd314d3e81a11319b82f4d807f"
  },
  {
    "url": "index.html",
    "revision": "ddbdb0d885675ab2fd2c56a9e11d0a27"
  },
  {
    "url": "logo.png",
    "revision": "7623b31ea8912e775aa903f3da491179"
  }
].concat(self.__precacheManifest || []);
workbox.precaching.precacheAndRoute(self.__precacheManifest, {});
addEventListener('message', event => {
  const replyPort = event.ports[0]
  const message = event.data
  if (replyPort && message && message.type === 'skip-waiting') {
    event.waitUntil(
      self.skipWaiting().then(
        () => replyPort.postMessage({ error: null }),
        error => replyPort.postMessage({ error })
      )
    )
  }
})
