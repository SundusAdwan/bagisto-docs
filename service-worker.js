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
    "revision": "92accad2b61bc4fcab61a177a23f7a1f"
  },
  {
    "url": "1.5.x/advanced/create-payment-method.html",
    "revision": "f49914ab9ce53629a5c50d42b3ba0b08"
  },
  {
    "url": "1.5.x/advanced/create-product-type.html",
    "revision": "4bd0cc77559fc00ce0b3e5315aed9bc0"
  },
  {
    "url": "1.5.x/advanced/create-shipping-method.html",
    "revision": "857f7082ebfc29c7e8bd0d6026cd1f4c"
  },
  {
    "url": "1.5.x/advanced/events.html",
    "revision": "0001c8a6512a23753b2c930e98040818"
  },
  {
    "url": "1.5.x/advanced/helpers.html",
    "revision": "1e66255c851b104717dbb546bd1f2ed8"
  },
  {
    "url": "1.5.x/advanced/index.html",
    "revision": "051ab2e839a904c5abda0db54a33ddf4"
  },
  {
    "url": "1.5.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "a1a619f9859d703b9141cc200e4f76a1"
  },
  {
    "url": "1.5.x/advanced/override-core-model.html",
    "revision": "8c332cce10717cc3a1ab74dceba1dfe8"
  },
  {
    "url": "1.5.x/advanced/render-event.html",
    "revision": "29895d543183a099600c7e6654ef4966"
  },
  {
    "url": "1.5.x/advanced/security-practice.html",
    "revision": "be75aee9fc381a02f2c1da24ebd060da"
  },
  {
    "url": "1.5.x/architecture/frontend.html",
    "revision": "d826bcdd799d795753598786dfa0c38d"
  },
  {
    "url": "1.5.x/architecture/index.html",
    "revision": "da4f4d78103581fd5bc8e8a8f1b6c258"
  },
  {
    "url": "1.5.x/architecture/modular-design.html",
    "revision": "3b50cff374b907a6b5037734387ed7b7"
  },
  {
    "url": "1.5.x/architecture/packages.html",
    "revision": "ba8da161babcd908616f32a0afbb1239"
  },
  {
    "url": "1.5.x/architecture/performance.html",
    "revision": "1ae779c28c484370cff2dd24c21d502b"
  },
  {
    "url": "1.5.x/architecture/repository-pattern.html",
    "revision": "653e854c0d2cb451e8045aac7f0fb7c8"
  },
  {
    "url": "1.5.x/architecture/theme.html",
    "revision": "acd9165c00fd0fa59409599a22db972c"
  },
  {
    "url": "1.5.x/deploy/index.html",
    "revision": "6ec0e960a2437ce2683c41761b8cff11"
  },
  {
    "url": "1.5.x/introduction/docker.html",
    "revision": "1858d6fa828bbac5c7e55a1ae69a22ce"
  },
  {
    "url": "1.5.x/introduction/index.html",
    "revision": "6a92a87ba78c2492d8938231ddd416d2"
  },
  {
    "url": "1.5.x/introduction/installation.html",
    "revision": "2bd3ebf20194d8c17a66d50405d43ffb"
  },
  {
    "url": "1.5.x/introduction/requirements.html",
    "revision": "aeab2f65e0e1242352c4b187963b05e0"
  },
  {
    "url": "1.5.x/packages/add-menu-in-admin.html",
    "revision": "6f05dd98423c8a2638ac29adb2d880cd"
  },
  {
    "url": "1.5.x/packages/assets.html",
    "revision": "b9d9e4c75f71cf0c61661ba2cc5d9b48"
  },
  {
    "url": "1.5.x/packages/controllers.html",
    "revision": "9f0179553e2f9312b1704ec91b093696"
  },
  {
    "url": "1.5.x/packages/create-acl.html",
    "revision": "a97d848c1502e95da536b39f6b136d94"
  },
  {
    "url": "1.5.x/packages/create-custom-configuration.html",
    "revision": "f8f8f00b894518adf449b5d5b64e1d10"
  },
  {
    "url": "1.5.x/packages/create-migrations.html",
    "revision": "6f43bcf3b8fba20c9f384fda87f09971"
  },
  {
    "url": "1.5.x/packages/create-models.html",
    "revision": "8c8c81a68a258fc1dce3cc1499736963"
  },
  {
    "url": "1.5.x/packages/create-package.html",
    "revision": "36f771cb18cd4d3fd130add426543424"
  },
  {
    "url": "1.5.x/packages/customize-hompepage-menu.html",
    "revision": "de9499482b80105901c8a36b8b024457"
  },
  {
    "url": "1.5.x/packages/datagrid.html",
    "revision": "f6d579b7a218a19a68a832e91a766197"
  },
  {
    "url": "1.5.x/packages/index.html",
    "revision": "44653ed8a3609e1bf4371acc2565c317"
  },
  {
    "url": "1.5.x/packages/layouts.html",
    "revision": "82613c154da38abda7065b108017cac0"
  },
  {
    "url": "1.5.x/packages/localization.html",
    "revision": "ae167af62fd1b98e1b7539f4b1d3ed26"
  },
  {
    "url": "1.5.x/packages/routes.html",
    "revision": "bcc021eff39508a187fc1837631eaa4e"
  },
  {
    "url": "1.5.x/packages/store-data-through-repositories.html",
    "revision": "e93c8b09bf07218ee5ba10d254c88d11"
  },
  {
    "url": "1.5.x/packages/validation.html",
    "revision": "514695173d011891cc2e8c243587893a"
  },
  {
    "url": "1.5.x/packages/views.html",
    "revision": "91a6c3745a0e654289dde5df217d7cc9"
  },
  {
    "url": "1.5.x/prologue/contribution-guide.html",
    "revision": "c1371cf00eee893ce10b5fc6280cfae9"
  },
  {
    "url": "1.5.x/prologue/index.html",
    "revision": "86aa4f527c5e52fc11bd13d9d34c131f"
  },
  {
    "url": "1.5.x/prologue/upgrade-guide.html",
    "revision": "e71d8556380bd1558fe17ac8584c1cec"
  },
  {
    "url": "1.5.x/themes/create-admin-theme.html",
    "revision": "76216c483afb54bd832cb530d7f1e243"
  },
  {
    "url": "1.5.x/themes/create-theme.html",
    "revision": "1f0e5f46f0da0260bcf26041c7838682"
  },
  {
    "url": "1.5.x/themes/index.html",
    "revision": "30639b213305f321a4a6e0becbdd5174"
  },
  {
    "url": "1.5.x/themes/integrate-image-search-in-theme.html",
    "revision": "07e0397ba748f50f25b343fc52bfe68c"
  },
  {
    "url": "1.5.x/themes/notification.html",
    "revision": "1c640ca9e79d75eb511b555da405b5f6"
  },
  {
    "url": "1.x/admin-theme/index.html",
    "revision": "bdbc864f56911b094d60104cf2ee1db1"
  },
  {
    "url": "1.x/admin-theme/notification.html",
    "revision": "d1fb94ee0943e2ec6f74fec08f5c3967"
  },
  {
    "url": "1.x/advanced/create-payment-method.html",
    "revision": "67548609cc15c225d08fae22ffc299b6"
  },
  {
    "url": "1.x/advanced/create-product-type.html",
    "revision": "3c98b50e8031104012f8165d59efba55"
  },
  {
    "url": "1.x/advanced/create-shipping-method.html",
    "revision": "16ddd524a4b5ae367b2adc66e2678b30"
  },
  {
    "url": "1.x/advanced/datagrid.html",
    "revision": "dd47d3a0c003d09577cdc78557017062"
  },
  {
    "url": "1.x/advanced/events.html",
    "revision": "43b29f2df8495b69af704938a0f6f8e6"
  },
  {
    "url": "1.x/advanced/helpers.html",
    "revision": "18b9d5dc1ed1960b69c53f6efe30513e"
  },
  {
    "url": "1.x/advanced/index.html",
    "revision": "4319d31ebf6e23e3b05a0a98e4446351"
  },
  {
    "url": "1.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "2bf37cab38ca55b5f3154a1cea753246"
  },
  {
    "url": "1.x/advanced/override-core-model.html",
    "revision": "a6dbadba6f8262b82dc8e196519d9c83"
  },
  {
    "url": "1.x/advanced/render-event.html",
    "revision": "88c3ef06c66a96e1fc764dd73df5f9b5"
  },
  {
    "url": "1.x/advanced/security-practice.html",
    "revision": "7d9149586353160d2c38e8b44417a798"
  },
  {
    "url": "1.x/api/addresses.html",
    "revision": "8e79c06f75f5c19ef37c5b39d32832b5"
  },
  {
    "url": "1.x/api/attribute-families.html",
    "revision": "003f54a853c4347b2efa8946df103370"
  },
  {
    "url": "1.x/api/attributes.html",
    "revision": "f927b12ccc54b20ce93c032618064032"
  },
  {
    "url": "1.x/api/cart.html",
    "revision": "e80ac93a8cd50a3a99b4bb7c79ed714a"
  },
  {
    "url": "1.x/api/categories.html",
    "revision": "58440a457b7f93581743e180c380666d"
  },
  {
    "url": "1.x/api/customers.html",
    "revision": "c5afed2188d0404cbe727a92beee0b45"
  },
  {
    "url": "1.x/api/explanation.html",
    "revision": "57c13902683e8b315d26e46dc90004bd"
  },
  {
    "url": "1.x/api/getting-started-with-the-api.html",
    "revision": "5aaded4e4a8d9153b7ccb1f6b3a51841"
  },
  {
    "url": "1.x/api/index.html",
    "revision": "626dda954a88931c4d540315cfd1ffbf"
  },
  {
    "url": "1.x/api/invoices.html",
    "revision": "39bb836a3168596a88ae2b4348dc81e3"
  },
  {
    "url": "1.x/api/locales.html",
    "revision": "90d6e6c610c75ac0ef0e5d79740ef74a"
  },
  {
    "url": "1.x/api/orders.html",
    "revision": "d5c90c5849c121b0f4dcff3424f4ebd0"
  },
  {
    "url": "1.x/api/products.html",
    "revision": "7d9ebcddb96d28c0c14e0c9fb710a7e2"
  },
  {
    "url": "1.x/api/reviews.html",
    "revision": "116b87f74f2988167085d0601545104c"
  },
  {
    "url": "1.x/api/shipments.html",
    "revision": "6de6c5c8fe201b629a59ac9d8dbffe26"
  },
  {
    "url": "1.x/api/transactions.html",
    "revision": "b01b79c4ab13716ca697718a81fbb87e"
  },
  {
    "url": "1.x/api/wishlists.html",
    "revision": "41f4f50b613f73b6fb8ba57cdda9d6d0"
  },
  {
    "url": "1.x/deploy/index.html",
    "revision": "522decd89232f40257d979ed29f8d038"
  },
  {
    "url": "1.x/graphql-admin-api/attribute-families.html",
    "revision": "ff564ebfc71a452edaeaab9c815a0fa2"
  },
  {
    "url": "1.x/graphql-admin-api/attribute-groups.html",
    "revision": "74237445b4d573d5d95bcee5a9345331"
  },
  {
    "url": "1.x/graphql-admin-api/attributes.html",
    "revision": "56af42e43885a46ec956e0573f87e07e"
  },
  {
    "url": "1.x/graphql-admin-api/categories.html",
    "revision": "6bcf4d01de65195ebfd95e6eec9f75ac"
  },
  {
    "url": "1.x/graphql-admin-api/cms.html",
    "revision": "272a83fd09dcbd598e6e5866c67d9469"
  },
  {
    "url": "1.x/graphql-admin-api/customers.html",
    "revision": "7c439d0f571df676bc23fe8fe632aa3d"
  },
  {
    "url": "1.x/graphql-admin-api/explanation.html",
    "revision": "b19c31ed091485b909f2cc3bacce7f23"
  },
  {
    "url": "1.x/graphql-admin-api/getting-started-with-the-api.html",
    "revision": "d47379d785b796636e8e5ca884195dd3"
  },
  {
    "url": "1.x/graphql-admin-api/index.html",
    "revision": "c300d9ee7c99878ac2b123307929b3a5"
  },
  {
    "url": "1.x/graphql-admin-api/installation.html",
    "revision": "9a222da4214b0b729939082cda1d40b8"
  },
  {
    "url": "1.x/graphql-admin-api/products.html",
    "revision": "7e47d4baa8bbdf9ecb8bc574ffbc9784"
  },
  {
    "url": "1.x/graphql-admin-api/promotions.html",
    "revision": "cd324ec89146c9350e54d1c441f5bb2d"
  },
  {
    "url": "1.x/graphql-admin-api/sales.html",
    "revision": "0f72bcf41027cb7f47d85cd9b36304f9"
  },
  {
    "url": "1.x/graphql-admin-api/settings.html",
    "revision": "7280dc51598ef17b55a397119aa37d2a"
  },
  {
    "url": "1.x/graphql-admin-api/velocity.html",
    "revision": "11e9f60cdeb7d2bffc6630ab09ecbb84"
  },
  {
    "url": "1.x/graphql-shop-api/addresses.html",
    "revision": "b6cf5506f5553e7fe953adf570f76e85"
  },
  {
    "url": "1.x/graphql-shop-api/cart.html",
    "revision": "774fcd2c728d504be54fae36f7b085d8"
  },
  {
    "url": "1.x/graphql-shop-api/checkout.html",
    "revision": "cc6768580dbfcff3026458302c654b73"
  },
  {
    "url": "1.x/graphql-shop-api/compare.html",
    "revision": "97854c16175a68c0c653f22b93792fea"
  },
  {
    "url": "1.x/graphql-shop-api/downloadable-links.html",
    "revision": "a6f318c2174d587f490f2720889a6060"
  },
  {
    "url": "1.x/graphql-shop-api/getting-started-with-the-api.html",
    "revision": "6815d37494878ced2f45fb96ea9e3ecc"
  },
  {
    "url": "1.x/graphql-shop-api/homepage.html",
    "revision": "e08d717c9c5d2129de3f226f3a5f5e9c"
  },
  {
    "url": "1.x/graphql-shop-api/index.html",
    "revision": "1af0d7a70e4d735f174b554274e73011"
  },
  {
    "url": "1.x/graphql-shop-api/orders.html",
    "revision": "2536954599d7bc1fe8c1977f46fb314b"
  },
  {
    "url": "1.x/graphql-shop-api/reviews.html",
    "revision": "180b28463fb07bdf7a5c090df8b0d7ca"
  },
  {
    "url": "1.x/graphql-shop-api/wishlists.html",
    "revision": "f9422b914beeb7c76931464da10f78ba"
  },
  {
    "url": "1.x/introduction/docker.html",
    "revision": "91e9b56a032e9c64a5914040508a3cb0"
  },
  {
    "url": "1.x/introduction/index.html",
    "revision": "942799c4e6665d262448d71a78a79f25"
  },
  {
    "url": "1.x/introduction/installation.html",
    "revision": "3db4a75617842ba37ba1f65d693e220d"
  },
  {
    "url": "1.x/introduction/requirements.html",
    "revision": "1a61c38f3aa2be1a078f512fe1197d57"
  },
  {
    "url": "1.x/introduction/upgrade-to-latest-bagisto.html",
    "revision": "edc1a87a76f99838030bd87534f07f77"
  },
  {
    "url": "1.x/packages/add-menu-in-admin.html",
    "revision": "6e6c4d22b82db2854775a4824e1cddfa"
  },
  {
    "url": "1.x/packages/create-acl.html",
    "revision": "206c6edd58d9b7f39e36c81fe9ff4dc3"
  },
  {
    "url": "1.x/packages/create-custom-configuration.html",
    "revision": "999a0529652be2a7be0178a14351a370"
  },
  {
    "url": "1.x/packages/create-migrations.html",
    "revision": "9362f80272f7df2cc173c6f933924306"
  },
  {
    "url": "1.x/packages/create-models.html",
    "revision": "dbcfdba55c827b71e2245a49b71ef035"
  },
  {
    "url": "1.x/packages/create-package.html",
    "revision": "ad5bb76717599383644d08f01ec29e14"
  },
  {
    "url": "1.x/packages/index.html",
    "revision": "d7ac48f0b1d93d2b54c8a061692eb389"
  },
  {
    "url": "1.x/packages/store-data-through-repositories.html",
    "revision": "cfc1e21ec2c261beb363114291d59a2e"
  },
  {
    "url": "1.x/themes/change-email-template.html",
    "revision": "13e4120fb0e5738e829336cc6d52b3ef"
  },
  {
    "url": "1.x/themes/create-admin-theme.html",
    "revision": "45867b1ec6f8c352bf2c8a77d74db672"
  },
  {
    "url": "1.x/themes/create-theme.html",
    "revision": "150e49324901a9a827554c38c15b4b27"
  },
  {
    "url": "1.x/themes/customize-hompepage-menu.html",
    "revision": "0c1c825f60fe2eba63f9b90f55b98dd9"
  },
  {
    "url": "1.x/themes/index.html",
    "revision": "9c537738bd111f16cdf89b4e83592b64"
  },
  {
    "url": "1.x/themes/integrate-image-search-in-theme.html",
    "revision": "8c1434d05d791896e7ba8db80153f148"
  },
  {
    "url": "1.x/themes/tracer.html",
    "revision": "38a751009783091bd7ef65d399c9ee49"
  },
  {
    "url": "1.x/translations/change-the-language-of-error-validations-on-your-store.html",
    "revision": "554e1b3bd8cb4f41099108a22766b545"
  },
  {
    "url": "1.x/translations/index.html",
    "revision": "859806f17b1d684953be49898bdb233d"
  },
  {
    "url": "1.x/translations/translation-based-on-locale.html",
    "revision": "6143b0ec132cf15737f8e174fc94c34a"
  },
  {
    "url": "1.x/user-guides/cart-catalog-rule.html",
    "revision": "c52d2949acd14c92ebf5a5549637bc0c"
  },
  {
    "url": "1.x/user-guides/cart-rule.html",
    "revision": "f3907d9f1db3d834f9b9c1d314d10409"
  },
  {
    "url": "1.x/user-guides/index.html",
    "revision": "c9b0956e948f0bcb7dae99619b67b18f"
  },
  {
    "url": "1.x/user-guides/social-auth.html",
    "revision": "bc20e6ae380fabc3956237ddea8bc9f0"
  },
  {
    "url": "1.x/user-guides/tax-rates.html",
    "revision": "259dfd116a6eb7e4978ef6dba65304ea"
  },
  {
    "url": "2.x/advanced/change-email-template.html",
    "revision": "20ff67e0e22ca08feff44e099aa93fd8"
  },
  {
    "url": "2.x/advanced/create-payment-method.html",
    "revision": "d3e64b6939a3fb56a9e4792704609c07"
  },
  {
    "url": "2.x/advanced/create-product-type.html",
    "revision": "86ce619ff9d32bb0b27c71c6088401d7"
  },
  {
    "url": "2.x/advanced/create-shipping-method.html",
    "revision": "b79acf89571e500ee3d0a3173aa4abfd"
  },
  {
    "url": "2.x/advanced/events.html",
    "revision": "ff20b1379c8da54b62010cb66ea7cb27"
  },
  {
    "url": "2.x/advanced/helpers.html",
    "revision": "5b2a30519022a977e68349b25e51e8f9"
  },
  {
    "url": "2.x/advanced/index.html",
    "revision": "bdc330853e6ddae911b7d29d65a5b3df"
  },
  {
    "url": "2.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "57a2407ada75e6d141a3f357eeaa19fc"
  },
  {
    "url": "2.x/advanced/override-core-model.html",
    "revision": "702d0fdcd98963b5debbf3fd0a4e02c3"
  },
  {
    "url": "2.x/advanced/render-event.html",
    "revision": "52f158312b0b358a834c6be6aa877133"
  },
  {
    "url": "2.x/advanced/security-practice.html",
    "revision": "85462f1d7f4500d9f58c00ea4e11b650"
  },
  {
    "url": "2.x/architecture/frontend.html",
    "revision": "da5e5f9f36f978715c4fc16b8f778eef"
  },
  {
    "url": "2.x/architecture/index.html",
    "revision": "53398770d9c4d0cad5f9b28b6f329edc"
  },
  {
    "url": "2.x/architecture/modular-design.html",
    "revision": "ec32700680a029b603a42b7dae35a8a2"
  },
  {
    "url": "2.x/architecture/packages.html",
    "revision": "46b626a64575ad2f27bc22cfd8da7588"
  },
  {
    "url": "2.x/architecture/performance.html",
    "revision": "55df11cee64b4d21af698188840a8840"
  },
  {
    "url": "2.x/architecture/repository-pattern.html",
    "revision": "dd58a5a3b219d3517569c3b1111ad60d"
  },
  {
    "url": "2.x/architecture/theme.html",
    "revision": "d0a323a447e3e691aae9eadba14d35b1"
  },
  {
    "url": "2.x/deploy/index.html",
    "revision": "02c4bb0e056ea50fed8c0319b531ab66"
  },
  {
    "url": "2.x/introduction/docker.html",
    "revision": "8bbb8a6742b121dca69320ec3c5b0fb3"
  },
  {
    "url": "2.x/introduction/index.html",
    "revision": "10a10922c198401a148bdfbf2021cf5a"
  },
  {
    "url": "2.x/introduction/installation.html",
    "revision": "e13e21411be273a0e65932f8901dc272"
  },
  {
    "url": "2.x/introduction/requirements.html",
    "revision": "f78a9276ba75b2250777b9bc0a0e97c4"
  },
  {
    "url": "2.x/packages/add-menu-in-admin.html",
    "revision": "c69ef0ef9705fba60d82f54d8ed8b834"
  },
  {
    "url": "2.x/packages/assets.html",
    "revision": "71613b6a89db0f2344063b434fb66f24"
  },
  {
    "url": "2.x/packages/blade-components.html",
    "revision": "c187d2ce32434ce0c2e038142cce97b7"
  },
  {
    "url": "2.x/packages/controllers.html",
    "revision": "bd6ebdccd2870138a0ce814f79742ab6"
  },
  {
    "url": "2.x/packages/create-acl.html",
    "revision": "bddffef81a35fb7538b455a972f0b6f7"
  },
  {
    "url": "2.x/packages/create-custom-configuration.html",
    "revision": "7db46f0d142db6e6b4a204acba08f8cb"
  },
  {
    "url": "2.x/packages/create-migrations.html",
    "revision": "f6c6c7db6545e2ed9fbc99dba487f9a2"
  },
  {
    "url": "2.x/packages/create-models.html",
    "revision": "8d9dc57ed292dcc21857000772724515"
  },
  {
    "url": "2.x/packages/create-package.html",
    "revision": "6f88bc8c9d25803b2c6b4fd3f57ec172"
  },
  {
    "url": "2.x/packages/customize-hompepage-menu.html",
    "revision": "c5ac2d398cb341aded38cc7a70f53cb6"
  },
  {
    "url": "2.x/packages/datagrid.html",
    "revision": "633d92214d12f4163fca6f635dd0484c"
  },
  {
    "url": "2.x/packages/index.html",
    "revision": "e77e34b4d37fa028d00fe2e79b54fa22"
  },
  {
    "url": "2.x/packages/layouts.html",
    "revision": "9ac85e70354bada78ed39eb27d005f53"
  },
  {
    "url": "2.x/packages/localization.html",
    "revision": "617a6d3447334702b65cecaa907a9615"
  },
  {
    "url": "2.x/packages/routes.html",
    "revision": "5b9bccb884054e9d9cb6f9f42b392658"
  },
  {
    "url": "2.x/packages/store-data-through-repositories.html",
    "revision": "6a92b624bc4c0a2efc38af60b33224fa"
  },
  {
    "url": "2.x/packages/validation.html",
    "revision": "ca651fc3360fde8a3bf1b873c0479d20"
  },
  {
    "url": "2.x/packages/views.html",
    "revision": "5be7553902e56a253caa75b908634d1b"
  },
  {
    "url": "2.x/prologue/contribution-guide.html",
    "revision": "05b102fa351ba0ed42df6e393c2c4559"
  },
  {
    "url": "2.x/prologue/index.html",
    "revision": "e16a2f638f7b8cae88d3c9d9db84c3af"
  },
  {
    "url": "2.x/prologue/upgrade-guide.html",
    "revision": "aeab69a549634cbe16f90f30694ae61a"
  },
  {
    "url": "2.x/themes/create-admin-theme.html",
    "revision": "7da824b62ee99de885c265149abe025b"
  },
  {
    "url": "2.x/themes/create-theme.html",
    "revision": "19f3509072d433f9ca9083f98b3d0ea2"
  },
  {
    "url": "2.x/themes/index.html",
    "revision": "ed1f5992265a520c0da8d03610320057"
  },
  {
    "url": "2.x/themes/integrate-image-search-in-theme.html",
    "revision": "43d659c37ab833e45b03431571d924a1"
  },
  {
    "url": "2.x/themes/notification.html",
    "revision": "163a0d81a06d4d6a1737ab291f771565"
  },
  {
    "url": "404.html",
    "revision": "bc3699ff7f38e458a1d395e1eead37a0"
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
    "url": "assets/js/101.a791a516.js",
    "revision": "e303103fb73058688ed9b875c4e9ad13"
  },
  {
    "url": "assets/js/102.927c7efa.js",
    "revision": "5edafaff32d076eb63ee99d076848b78"
  },
  {
    "url": "assets/js/103.cd067644.js",
    "revision": "a4e53b12c5f005006af1e234ed4d5b5e"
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
    "url": "assets/js/107.2766b0e4.js",
    "revision": "a804aa200221b0daa7b6f9ae6dc77891"
  },
  {
    "url": "assets/js/108.54b53088.js",
    "revision": "4abaf38fc2d60dc8629f307e36d26054"
  },
  {
    "url": "assets/js/109.b6aa9d23.js",
    "revision": "aed8a3254dfc1d43a0add095a551d6de"
  },
  {
    "url": "assets/js/11.e3511c0b.js",
    "revision": "3844e26963d0deef36aa6d1b099dfcbe"
  },
  {
    "url": "assets/js/110.befd8c63.js",
    "revision": "742ba69823dac7c236b424002a8467fb"
  },
  {
    "url": "assets/js/111.7902c6a9.js",
    "revision": "db5ea690f4f7fe77ca13436f9b0f9afe"
  },
  {
    "url": "assets/js/112.fe9a7c91.js",
    "revision": "858e784f031340764141085887a5c2a2"
  },
  {
    "url": "assets/js/113.5cd70541.js",
    "revision": "31bb7ac36906757a22f1a2c9a23f6a5c"
  },
  {
    "url": "assets/js/114.74a24f48.js",
    "revision": "accc1f8661b6eb39b1a3a722190e3e17"
  },
  {
    "url": "assets/js/115.e5ecc078.js",
    "revision": "0075104e6a574a599d51fec766043616"
  },
  {
    "url": "assets/js/116.5aea00d7.js",
    "revision": "ff14caeface9e63cb7f06d338db49afc"
  },
  {
    "url": "assets/js/117.d5d7a001.js",
    "revision": "d2b4081d57ce11176f51f6dde42b2986"
  },
  {
    "url": "assets/js/118.78d76382.js",
    "revision": "a6c953418632da56f3620cb10e5866bc"
  },
  {
    "url": "assets/js/119.7b298f0f.js",
    "revision": "4a7dba9f4642e4ad17f8e575965133f1"
  },
  {
    "url": "assets/js/12.78473208.js",
    "revision": "58bbc7a32092ed32d122f83faf4422b4"
  },
  {
    "url": "assets/js/120.871d1d83.js",
    "revision": "2551249018210649a6002e7bc4467a74"
  },
  {
    "url": "assets/js/121.bf5a9319.js",
    "revision": "c02e291391940ed260b57084703d5d56"
  },
  {
    "url": "assets/js/122.855601c9.js",
    "revision": "98073d15043aa9996b51a6f8bcfc5d67"
  },
  {
    "url": "assets/js/123.159be8de.js",
    "revision": "3732e5517bd1010e0ee563a91b8d8448"
  },
  {
    "url": "assets/js/124.bfb0e4d9.js",
    "revision": "7799d7f25ec1465b9987bd5214e2b2c0"
  },
  {
    "url": "assets/js/125.0c4ae716.js",
    "revision": "f12d577c7c3dcb117447e1e6eebdb0ef"
  },
  {
    "url": "assets/js/126.00756d01.js",
    "revision": "bf42e8900d76cd25d4b1a2b039590634"
  },
  {
    "url": "assets/js/127.92e532c6.js",
    "revision": "4a090025f5fef22eb300dd9294ce8e21"
  },
  {
    "url": "assets/js/128.a89c6824.js",
    "revision": "febf1f3341a38f3b7b00a4e4361a39f8"
  },
  {
    "url": "assets/js/129.e7333e5e.js",
    "revision": "8f894a61da198e610a5582729788a221"
  },
  {
    "url": "assets/js/13.31a0560d.js",
    "revision": "ea6e92214fa52736f15523075918fc6d"
  },
  {
    "url": "assets/js/130.a737fe59.js",
    "revision": "e63cf43830a74faafe30b3c1d1cce270"
  },
  {
    "url": "assets/js/131.2b382360.js",
    "revision": "da7f5b1b9c0cb3e0c395a8d0e998b5ac"
  },
  {
    "url": "assets/js/132.d10ddfbf.js",
    "revision": "980ee8ee4e353abd3099b5f53bc7eff7"
  },
  {
    "url": "assets/js/133.fddf300c.js",
    "revision": "a54f3cb32144b4401ac39115935ee76c"
  },
  {
    "url": "assets/js/134.88c8e148.js",
    "revision": "7e7e26b9d70745c169c6a19f3f886ec0"
  },
  {
    "url": "assets/js/135.e93fa723.js",
    "revision": "2d04f6e69390cc0604299e0e700fe39b"
  },
  {
    "url": "assets/js/136.03311d00.js",
    "revision": "694dea87b2b12149dffb537de2a83629"
  },
  {
    "url": "assets/js/137.f309ccf3.js",
    "revision": "c8b8dc40cf165452d08abbd191f2dff9"
  },
  {
    "url": "assets/js/138.0bd567c1.js",
    "revision": "83273b6d97b1f5627e9f249116cc4cf3"
  },
  {
    "url": "assets/js/139.471254ee.js",
    "revision": "3f36314562a20becc59c300049b3bdf3"
  },
  {
    "url": "assets/js/14.2de5f04f.js",
    "revision": "445196def24ff4a502a6675e6e4eb32d"
  },
  {
    "url": "assets/js/140.7f6cbd18.js",
    "revision": "e21041d5071b31c718490ec0862a4915"
  },
  {
    "url": "assets/js/141.24e22b80.js",
    "revision": "12ea66b6d25dd07bb282dd63ce5e86c6"
  },
  {
    "url": "assets/js/142.e84d99ab.js",
    "revision": "7481773b8a636b2947a4af05c506095f"
  },
  {
    "url": "assets/js/143.5843ae1b.js",
    "revision": "619641dc05a927ffbd9e8650f7917423"
  },
  {
    "url": "assets/js/144.d0645ee3.js",
    "revision": "b7621c99dac292751f1fb7aba716f5da"
  },
  {
    "url": "assets/js/145.733bbed1.js",
    "revision": "2ae8e1d09eafc56b0171e720eb074118"
  },
  {
    "url": "assets/js/146.6062f7f5.js",
    "revision": "d2db81cd64c40f6a7b818af8c0bfea1c"
  },
  {
    "url": "assets/js/147.d8cf0b0a.js",
    "revision": "2a849d7d89003cc702b7728fcc9ac10c"
  },
  {
    "url": "assets/js/148.2892d8c3.js",
    "revision": "d34794f942363837e4a124d81b24825d"
  },
  {
    "url": "assets/js/149.7aa7a711.js",
    "revision": "e5247e5230f68cdf384a4efd7413ece3"
  },
  {
    "url": "assets/js/15.cbfee7a2.js",
    "revision": "6c225e07870937133c325ad1acfed0c6"
  },
  {
    "url": "assets/js/150.06a664ac.js",
    "revision": "fd5fc6551e4a2a3279851e7ced9b4a80"
  },
  {
    "url": "assets/js/151.06a78359.js",
    "revision": "59584a15ca4fb819cc7347363dca5daf"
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
    "url": "assets/js/154.263bca67.js",
    "revision": "86887eff22ee6955d700a45f765bacd9"
  },
  {
    "url": "assets/js/155.360582eb.js",
    "revision": "820a992f49c37ab0c0232c20f61fac4e"
  },
  {
    "url": "assets/js/156.01bc80b1.js",
    "revision": "704e829b31527aeaaf352e4a4d90c28c"
  },
  {
    "url": "assets/js/157.1ef27c2f.js",
    "revision": "c4785293b1efecbbc6b568d7f2235fde"
  },
  {
    "url": "assets/js/158.769a4208.js",
    "revision": "df6635448fd5192756bc341c7d639cde"
  },
  {
    "url": "assets/js/159.19c8c952.js",
    "revision": "d8216ecd3fc7207b25f25444f258ecea"
  },
  {
    "url": "assets/js/16.5c0be8ec.js",
    "revision": "1b540d943fb2d3743c0cd26da3b8516c"
  },
  {
    "url": "assets/js/160.54566587.js",
    "revision": "8e57f20406221f062346c374daccbbf0"
  },
  {
    "url": "assets/js/161.e7b563eb.js",
    "revision": "f8b69e5f28aae053ffbf9e1003f627d2"
  },
  {
    "url": "assets/js/162.a0a9f5c7.js",
    "revision": "65a80fd48fbe0819881dee7c3c702ed4"
  },
  {
    "url": "assets/js/163.76dad7d9.js",
    "revision": "b0e1efc2cdee4aa8cef7c2bbc6973189"
  },
  {
    "url": "assets/js/164.bc0f16ac.js",
    "revision": "93ad5ceafe75947babadfed75884a591"
  },
  {
    "url": "assets/js/165.c5bd84e2.js",
    "revision": "8916c031391a5d3abf98e10d081aa26e"
  },
  {
    "url": "assets/js/166.371c9bb7.js",
    "revision": "7ab7202a7a1e89d64fc8d107528fdfbc"
  },
  {
    "url": "assets/js/167.a0a81318.js",
    "revision": "c4461208081b74e616cc6674345a7133"
  },
  {
    "url": "assets/js/168.a08101ea.js",
    "revision": "2bd5e30c6cb6a7cb165896b74dc21449"
  },
  {
    "url": "assets/js/169.650b0c10.js",
    "revision": "ff906c377076d58aa5317304e813f284"
  },
  {
    "url": "assets/js/17.28e7525b.js",
    "revision": "eb3dc509287158c8f296d0bc0fcfbd0a"
  },
  {
    "url": "assets/js/170.e521398e.js",
    "revision": "094997807be34e636751cb4c33b0b33d"
  },
  {
    "url": "assets/js/171.adc746e4.js",
    "revision": "4165f7b8866fcf1246e47ae29bf4e191"
  },
  {
    "url": "assets/js/172.b7a9afa2.js",
    "revision": "973df688b083c09873150ea4b23e3f24"
  },
  {
    "url": "assets/js/173.b637ccc9.js",
    "revision": "be43890372ec4a41602a40980afc1a6b"
  },
  {
    "url": "assets/js/174.5347a142.js",
    "revision": "9f4902a1a5ecc1aff6e5305fb2d497bd"
  },
  {
    "url": "assets/js/175.f730edc0.js",
    "revision": "29e82d5bfc07789705c10a91cb506c0c"
  },
  {
    "url": "assets/js/176.9974f2ac.js",
    "revision": "a5bbcecfb4ef47685e030e8197996083"
  },
  {
    "url": "assets/js/177.91e1c738.js",
    "revision": "ca62a57ca05127c03c8c28dca3ab864f"
  },
  {
    "url": "assets/js/178.f98df700.js",
    "revision": "776eb37ab0d29d91187a766fff23ab45"
  },
  {
    "url": "assets/js/179.78c2e721.js",
    "revision": "ffc6a1032177fff216fe3839e18e66d7"
  },
  {
    "url": "assets/js/18.017b7269.js",
    "revision": "bcb6b0fb799a2a3c16b0bb698b9bfca5"
  },
  {
    "url": "assets/js/180.149675ca.js",
    "revision": "63911b22925a434c7e6a643de555e37f"
  },
  {
    "url": "assets/js/181.e28da0a6.js",
    "revision": "d0376f64dcac1b6e927ef93eddd84a70"
  },
  {
    "url": "assets/js/182.6487d5d3.js",
    "revision": "9f8a951ea898167a7d99b0791441de14"
  },
  {
    "url": "assets/js/183.bc51e3b1.js",
    "revision": "9cfa189ca6d078ce3820835f28c5558c"
  },
  {
    "url": "assets/js/184.c47bb00a.js",
    "revision": "aad7353a001d54defb88d006a8a88a6f"
  },
  {
    "url": "assets/js/185.4b3b7f83.js",
    "revision": "4ab878ab87018ccbfce58c7747885630"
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
    "url": "assets/js/21.9d5a46c5.js",
    "revision": "a1e09d50fa64304da7202a613f6bcd8b"
  },
  {
    "url": "assets/js/22.fb1e565a.js",
    "revision": "a5482c41ed83f56c642fa506753329e6"
  },
  {
    "url": "assets/js/23.e01b246a.js",
    "revision": "adb2b5e3f8f1381f59649e85585d9c7c"
  },
  {
    "url": "assets/js/24.f647471f.js",
    "revision": "a520aecb4b40406dbf187251df771772"
  },
  {
    "url": "assets/js/25.3da2b3ea.js",
    "revision": "e3063349a1a7d692ec92d32d0b02d288"
  },
  {
    "url": "assets/js/26.58d0e7bc.js",
    "revision": "d0c033767c5ccfc302d974112e8d522f"
  },
  {
    "url": "assets/js/27.b87e2e27.js",
    "revision": "f9ddb8e524f683ecce65e13f28e3416e"
  },
  {
    "url": "assets/js/28.7e87af8c.js",
    "revision": "36383fe2cb8405b8cbf9085364c4326b"
  },
  {
    "url": "assets/js/29.904aef2e.js",
    "revision": "348c159b1c147ddb9308812d716bdce3"
  },
  {
    "url": "assets/js/3.67e2d0f8.js",
    "revision": "072a0d2f37c5cafad6e4f064e4c1c5f4"
  },
  {
    "url": "assets/js/30.76672a61.js",
    "revision": "d494ff78f7a53249bd0153521daeaf7a"
  },
  {
    "url": "assets/js/31.d3ec3ed8.js",
    "revision": "fe1a6e0cb4ed7855e03cc2e98c1eb7fa"
  },
  {
    "url": "assets/js/32.04a76eea.js",
    "revision": "189e8bbdb4d9d0af98838fd361f9fd7f"
  },
  {
    "url": "assets/js/33.54e79561.js",
    "revision": "07538c6f5617d95dc48a69d875f6ce8d"
  },
  {
    "url": "assets/js/34.9b3ac84c.js",
    "revision": "b1e256220aca857cc20e0e1dede756db"
  },
  {
    "url": "assets/js/35.cb015059.js",
    "revision": "0f5423231aba0830b4ef87ff476baacb"
  },
  {
    "url": "assets/js/36.30bcd9ef.js",
    "revision": "d142e2ce7931afe9247f2eefea63079d"
  },
  {
    "url": "assets/js/37.5b238c31.js",
    "revision": "43ecda2054544bd613c398b59c6edf9a"
  },
  {
    "url": "assets/js/38.9e54fcf2.js",
    "revision": "0b0267782964ab5bedce65250d2bf5a5"
  },
  {
    "url": "assets/js/39.812b13f3.js",
    "revision": "604cd4d25718e72d91570ccdc12114c5"
  },
  {
    "url": "assets/js/4.6a5d340c.js",
    "revision": "a9f7f5fbb608c4ea48a7454e59ffd888"
  },
  {
    "url": "assets/js/40.4b33ac9d.js",
    "revision": "d240cd037769f8239893f9c9c8ee9de1"
  },
  {
    "url": "assets/js/41.2a2bcf63.js",
    "revision": "762d5bf833d003b375c6fd99fda27054"
  },
  {
    "url": "assets/js/42.34096dc5.js",
    "revision": "25bed1d6bf5b30678fda678351e74dbd"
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
    "url": "assets/js/47.fa1c7363.js",
    "revision": "b70921bd94e9bbac88fc91bf8b8401c3"
  },
  {
    "url": "assets/js/48.766af5b1.js",
    "revision": "c6f9d9cb8ab272ed43b5fc2b1103180c"
  },
  {
    "url": "assets/js/49.bd574f10.js",
    "revision": "739345ad7fc1c0ed332d74389a48074b"
  },
  {
    "url": "assets/js/5.66fd9d37.js",
    "revision": "25b7acca5a3a031f4b127083fb63fbc2"
  },
  {
    "url": "assets/js/50.c6a78d0c.js",
    "revision": "da0e6d1bfcbf309d9854962b168fa382"
  },
  {
    "url": "assets/js/51.dccc502e.js",
    "revision": "9ed228dbab88b2eeb10d4f0eba358527"
  },
  {
    "url": "assets/js/52.76c298f7.js",
    "revision": "b3d880c1a6ea1356ee75d1c5090d247f"
  },
  {
    "url": "assets/js/53.c9ab87b7.js",
    "revision": "26706b40137b94e8feb80d6558d23176"
  },
  {
    "url": "assets/js/54.94e0e9d3.js",
    "revision": "13087e10079ca5ac3b9640f60b330497"
  },
  {
    "url": "assets/js/55.2a0f92ca.js",
    "revision": "11f2bf22979d4238ab1e0bd47de901a5"
  },
  {
    "url": "assets/js/56.fcbf14b6.js",
    "revision": "a67531e626fd6e050058e15185c03e0b"
  },
  {
    "url": "assets/js/57.04f1d768.js",
    "revision": "c6de4e67c21cadbf2b10cb0dfeeb765f"
  },
  {
    "url": "assets/js/58.42501e36.js",
    "revision": "fa033b288b072f241921afd98faeea07"
  },
  {
    "url": "assets/js/59.710fe114.js",
    "revision": "116d1123506abb3b1fe18c4cfaa82dd5"
  },
  {
    "url": "assets/js/6.3ec98cad.js",
    "revision": "f5da373cbd6861c0ef990056e011233c"
  },
  {
    "url": "assets/js/60.02e51a3b.js",
    "revision": "cbbbfc964c6e652fd3d3efb9e0857aae"
  },
  {
    "url": "assets/js/61.c5b5f355.js",
    "revision": "4596a8f9b80b4632586863b889c2d0b1"
  },
  {
    "url": "assets/js/62.6437e890.js",
    "revision": "9c810baadfcd4f5b4a9e0be2235504e1"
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
    "url": "assets/js/66.2d3431e6.js",
    "revision": "b89a57b244fd5b88ff6e53d055569502"
  },
  {
    "url": "assets/js/67.6309a3ff.js",
    "revision": "34f11dc9865eec731d4da402695c0294"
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
    "url": "assets/js/7.f75d44d5.js",
    "revision": "7174eb97c6ba4da340da51988cb9642c"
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
    "url": "assets/js/75.378edbce.js",
    "revision": "2f1197c1391b4894d5fa7a4e80172132"
  },
  {
    "url": "assets/js/76.1e47cf9e.js",
    "revision": "224dcdb7fc9f1a6c26c1a1bff5f863f6"
  },
  {
    "url": "assets/js/77.b7a82fbb.js",
    "revision": "ccf0858d2bbae295fb3262d78ce7142a"
  },
  {
    "url": "assets/js/78.67a40c14.js",
    "revision": "b756a617162d171f622898e8b43c8398"
  },
  {
    "url": "assets/js/79.feba0fdc.js",
    "revision": "09ce11ed114492335e74cb15af4a815d"
  },
  {
    "url": "assets/js/8.434b2a7a.js",
    "revision": "9660ab3403e61840204ebe69ea59a276"
  },
  {
    "url": "assets/js/80.582ddf8f.js",
    "revision": "991df0fa3a500322120fca264a69c507"
  },
  {
    "url": "assets/js/81.e37f93b3.js",
    "revision": "ae65d83d5d4bad34dc4fa61970d7cc70"
  },
  {
    "url": "assets/js/82.8dcf6ba8.js",
    "revision": "a2e49544ed4466c3a6ce0e76b08d29c9"
  },
  {
    "url": "assets/js/83.895b86e8.js",
    "revision": "66dcc7c98515d94e1f60f0fb3d023d79"
  },
  {
    "url": "assets/js/84.4c3847a7.js",
    "revision": "71d196a6c793358fadf5e20293931a0d"
  },
  {
    "url": "assets/js/85.283461c9.js",
    "revision": "5e39dbd07e9bc3c8859203a2bee14193"
  },
  {
    "url": "assets/js/86.490ce686.js",
    "revision": "3f4c601b6fa128e8ff09c84aa28d4415"
  },
  {
    "url": "assets/js/87.8bb3b4fa.js",
    "revision": "fab9f1d44f4a35d38aa139b7c5d08fe4"
  },
  {
    "url": "assets/js/88.728991dd.js",
    "revision": "2c86e57c2826c3d023ce7fbf7e43f75a"
  },
  {
    "url": "assets/js/89.b2ff48b4.js",
    "revision": "a4bfb0186f66e1d2feae5bc48689f8b3"
  },
  {
    "url": "assets/js/9.df610de2.js",
    "revision": "d61a61017a3dc97c221bcaedf97ff18a"
  },
  {
    "url": "assets/js/90.f6efdaaa.js",
    "revision": "9d1be4a70e6b593b544922893ca0857c"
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
    "url": "assets/js/93.81a25cc1.js",
    "revision": "7d07f030f7f16bd2a2b597972fa43c65"
  },
  {
    "url": "assets/js/94.d3751a34.js",
    "revision": "1c1fb35cab6a592754031d38aa5d2dca"
  },
  {
    "url": "assets/js/95.4b8e4f81.js",
    "revision": "3674c755ad6334c7f5b8ff659fa8fd42"
  },
  {
    "url": "assets/js/96.9a48ec24.js",
    "revision": "feabfc5fc6af848f58b4dfbf789012e1"
  },
  {
    "url": "assets/js/97.1ed8d73d.js",
    "revision": "147107bd941f0d676824112328f8d6e8"
  },
  {
    "url": "assets/js/98.e46513cd.js",
    "revision": "078c3eba7339261b8841cda931695a58"
  },
  {
    "url": "assets/js/99.c4f086d5.js",
    "revision": "ffa54d9e11827f7f43584bf4b0c0b7bd"
  },
  {
    "url": "assets/js/app.65d39f30.js",
    "revision": "5b81ba6a7fc51ba8e52a79808733c47d"
  },
  {
    "url": "index.html",
    "revision": "02f1182c391d74b01942cac45b5775c3"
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
