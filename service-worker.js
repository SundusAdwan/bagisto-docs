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
    "revision": "efb2ce5db5d286f8c28d4fd3f1d4d455"
  },
  {
    "url": "1.5.x/advanced/create-payment-method.html",
    "revision": "a35005a98fc491590075ec958f4821b2"
  },
  {
    "url": "1.5.x/advanced/create-product-type.html",
    "revision": "971aa9c2ed98811deddef24038000ae9"
  },
  {
    "url": "1.5.x/advanced/create-shipping-method.html",
    "revision": "6c2b9df563cfce842a7e89fd4295613e"
  },
  {
    "url": "1.5.x/advanced/events.html",
    "revision": "2f523c4f22215f2cd73ab7bdfbeb28fa"
  },
  {
    "url": "1.5.x/advanced/helpers.html",
    "revision": "03281c67da597b8713d67e7897cee547"
  },
  {
    "url": "1.5.x/advanced/index.html",
    "revision": "ae3426ae9770984919c61a82ece823a0"
  },
  {
    "url": "1.5.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "614e81fc450dc7dc6477f0ea241336e1"
  },
  {
    "url": "1.5.x/advanced/override-core-model.html",
    "revision": "2ac04f8c75d0dd50584b3be2b5ad0f55"
  },
  {
    "url": "1.5.x/advanced/render-event.html",
    "revision": "c0a0f9961d68174e1c71dcd5605ac679"
  },
  {
    "url": "1.5.x/advanced/security-practice.html",
    "revision": "34ec2095ea932bc1fab3286e4ce089fc"
  },
  {
    "url": "1.5.x/architecture/frontend.html",
    "revision": "96ba7b7bc7fe00c6e55d6f4517ebfb22"
  },
  {
    "url": "1.5.x/architecture/index.html",
    "revision": "c1b10335280fae44da3993caeafad9fd"
  },
  {
    "url": "1.5.x/architecture/modular-design.html",
    "revision": "9340a05aa0c01c85bff06a8c575d7b8f"
  },
  {
    "url": "1.5.x/architecture/packages.html",
    "revision": "e74ee818d8de12f88000b591c39be8a3"
  },
  {
    "url": "1.5.x/architecture/performance.html",
    "revision": "e6c8765f01ccc36b8bf46721ba719271"
  },
  {
    "url": "1.5.x/architecture/repository-pattern.html",
    "revision": "aeb38ced9d38ace6b0a4d50dff28746d"
  },
  {
    "url": "1.5.x/architecture/theme.html",
    "revision": "d16c79e2427bfbef42e35ac4ba04486b"
  },
  {
    "url": "1.5.x/deploy/index.html",
    "revision": "a8ca040b69c1a7b79a66e78fe1247155"
  },
  {
    "url": "1.5.x/introduction/docker.html",
    "revision": "9176de9512866d7ff3a201fc08035cff"
  },
  {
    "url": "1.5.x/introduction/index.html",
    "revision": "18179e63974bf6479ea670799f00b764"
  },
  {
    "url": "1.5.x/introduction/installation.html",
    "revision": "80c27e31a152943388fd3e22f258ef24"
  },
  {
    "url": "1.5.x/introduction/requirements.html",
    "revision": "d56061f088b4f887feb12c0b78e48171"
  },
  {
    "url": "1.5.x/packages/add-menu-in-admin.html",
    "revision": "d8e8aaf9e24405277756ac5d530c9c6b"
  },
  {
    "url": "1.5.x/packages/assets.html",
    "revision": "d2cc8e0cfbd7648535cb1bf0deec6b13"
  },
  {
    "url": "1.5.x/packages/controllers.html",
    "revision": "273a6543a5b8b64e64f8e02bb30c49ea"
  },
  {
    "url": "1.5.x/packages/create-acl.html",
    "revision": "ec662d22b19e93e14c6c8f20fdc3e63e"
  },
  {
    "url": "1.5.x/packages/create-custom-configuration.html",
    "revision": "9c490622b5ab98fc16500c08fb395ec0"
  },
  {
    "url": "1.5.x/packages/create-migrations.html",
    "revision": "cf7479e5dce65f1ee5002d9b6ce605f9"
  },
  {
    "url": "1.5.x/packages/create-models.html",
    "revision": "14c8f50cfb78cbfefc837f6606b299f3"
  },
  {
    "url": "1.5.x/packages/create-package.html",
    "revision": "348a99cd0ee6ee2ac2bc8dc724bad712"
  },
  {
    "url": "1.5.x/packages/customize-hompepage-menu.html",
    "revision": "4e9217bd179465f20f22cc0f56cc581e"
  },
  {
    "url": "1.5.x/packages/datagrid.html",
    "revision": "bb0d73085f9a0f27fc50337bccbf2bee"
  },
  {
    "url": "1.5.x/packages/index.html",
    "revision": "84d6d3366a2d753607a6abf7664bfea5"
  },
  {
    "url": "1.5.x/packages/layouts.html",
    "revision": "8d6e28ab1e071935ea52dfd667e51e71"
  },
  {
    "url": "1.5.x/packages/localization.html",
    "revision": "bcda92f032818010679a5db89a8b99eb"
  },
  {
    "url": "1.5.x/packages/routes.html",
    "revision": "35f7f09ff2a1369a1291b4de5532930b"
  },
  {
    "url": "1.5.x/packages/store-data-through-repositories.html",
    "revision": "df7737ea0f531b592b5d4bcdf0e76d67"
  },
  {
    "url": "1.5.x/packages/validation.html",
    "revision": "7f6ae11efd7d37c644c322d3404f1453"
  },
  {
    "url": "1.5.x/packages/views.html",
    "revision": "4bbdba0f7d86c61dc117db636d75bc9f"
  },
  {
    "url": "1.5.x/prologue/contribution-guide.html",
    "revision": "2a2cc4f100f539925a4a3d61286dccfc"
  },
  {
    "url": "1.5.x/prologue/index.html",
    "revision": "5549be17f4bd44043771324229ec1bbb"
  },
  {
    "url": "1.5.x/prologue/upgrade-guide.html",
    "revision": "66718e40ca486d37f32f501c8dc1eecb"
  },
  {
    "url": "1.5.x/themes/create-admin-theme.html",
    "revision": "10117b8003f6daa21b60e4dfafbdaa9d"
  },
  {
    "url": "1.5.x/themes/create-theme.html",
    "revision": "d5cbe721a6c040cb886881a661610b7c"
  },
  {
    "url": "1.5.x/themes/index.html",
    "revision": "d99b973b008f9ae15c8eb1ea4bb62a87"
  },
  {
    "url": "1.5.x/themes/integrate-image-search-in-theme.html",
    "revision": "75ef6f0365d68b23adab2631799adf00"
  },
  {
    "url": "1.5.x/themes/notification.html",
    "revision": "22e63e953b0db51a4cf35f1d310311aa"
  },
  {
    "url": "1.x/admin-theme/index.html",
    "revision": "6eb0e5cd335201665ae5b5f3ee440d93"
  },
  {
    "url": "1.x/admin-theme/notification.html",
    "revision": "8b99a53eb8a09c4f18653bb1638bdba6"
  },
  {
    "url": "1.x/advanced/create-payment-method.html",
    "revision": "847d292c5c35dcc9a342da85b5a18574"
  },
  {
    "url": "1.x/advanced/create-product-type.html",
    "revision": "272144e6f1880dda2788bcd187920d11"
  },
  {
    "url": "1.x/advanced/create-shipping-method.html",
    "revision": "9e243a3bb1b725c111183f4708c6c6af"
  },
  {
    "url": "1.x/advanced/datagrid.html",
    "revision": "4a438aa6994a182643f42661964af68f"
  },
  {
    "url": "1.x/advanced/events.html",
    "revision": "383e840a073918cb5995a0729f11cfc6"
  },
  {
    "url": "1.x/advanced/helpers.html",
    "revision": "8a1c0fc01d415ff58be7da796ca8d6ab"
  },
  {
    "url": "1.x/advanced/index.html",
    "revision": "9034b0dc39b4d0c38ec944d886a689fc"
  },
  {
    "url": "1.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "5288bc70425d00ec6f7a8e2525c73c40"
  },
  {
    "url": "1.x/advanced/override-core-model.html",
    "revision": "a31a424784053b454fbe58d3b9c3ffbc"
  },
  {
    "url": "1.x/advanced/render-event.html",
    "revision": "88251d8f2dfdf5094b7db9fd1a048e7f"
  },
  {
    "url": "1.x/advanced/security-practice.html",
    "revision": "f6a378490472d19785a82530e8ddf111"
  },
  {
    "url": "1.x/api/addresses.html",
    "revision": "05c3e1810de57bae0021605678abe625"
  },
  {
    "url": "1.x/api/attribute-families.html",
    "revision": "3c311de11ca3c9edad70a48f2d2d3455"
  },
  {
    "url": "1.x/api/attributes.html",
    "revision": "070a32cf7f17590d1f3356e49e2071db"
  },
  {
    "url": "1.x/api/cart.html",
    "revision": "ef828de7f71c92dae8cc96e628afd6e5"
  },
  {
    "url": "1.x/api/categories.html",
    "revision": "d8ce8a32f039e58e78b3773eaebc4571"
  },
  {
    "url": "1.x/api/customers.html",
    "revision": "15f8be8dd69b1c77a2341ee9c9ea5e62"
  },
  {
    "url": "1.x/api/explanation.html",
    "revision": "ac2d1a9798b8ced7cd4fbca5078e8100"
  },
  {
    "url": "1.x/api/getting-started-with-the-api.html",
    "revision": "d7b84ad0693394aaa5dbc45883caeb52"
  },
  {
    "url": "1.x/api/index.html",
    "revision": "45c607afca5801defcfeea05e2ea662b"
  },
  {
    "url": "1.x/api/invoices.html",
    "revision": "48707b55892321a2f36dd7ed076e41d3"
  },
  {
    "url": "1.x/api/locales.html",
    "revision": "e8b128a59e84970c66319601dc41986d"
  },
  {
    "url": "1.x/api/orders.html",
    "revision": "9aa32f3ce5739fade096266d6e48c17d"
  },
  {
    "url": "1.x/api/products.html",
    "revision": "3c42dd4bd99732f91067e28d53b69a32"
  },
  {
    "url": "1.x/api/reviews.html",
    "revision": "77ed48e9e5c5077aaf4768b67db0c211"
  },
  {
    "url": "1.x/api/shipments.html",
    "revision": "87330333e54bf2791e423af49bec77c8"
  },
  {
    "url": "1.x/api/transactions.html",
    "revision": "ad41d0d1b9e181214888f4bdb84cf282"
  },
  {
    "url": "1.x/api/wishlists.html",
    "revision": "f36faacd65a10663a9c03e3e9c4ccec8"
  },
  {
    "url": "1.x/deploy/index.html",
    "revision": "8151b5917bda19500b9bfcbdc0a28eae"
  },
  {
    "url": "1.x/graphql-admin-api/attribute-families.html",
    "revision": "23997d9d033380a6b777d21ebb6b89b3"
  },
  {
    "url": "1.x/graphql-admin-api/attribute-groups.html",
    "revision": "3262e1cf085d3f64f8b33ff0a9b1eaf6"
  },
  {
    "url": "1.x/graphql-admin-api/attributes.html",
    "revision": "6e5c1b8e8257ecbe9fb6a75d509cb98e"
  },
  {
    "url": "1.x/graphql-admin-api/categories.html",
    "revision": "98da5434a21a2ff44a8a60582236c3f4"
  },
  {
    "url": "1.x/graphql-admin-api/cms.html",
    "revision": "a1a22c626defeabff40cca8a86457217"
  },
  {
    "url": "1.x/graphql-admin-api/customers.html",
    "revision": "02d53d81e3c99e8447af56febb603551"
  },
  {
    "url": "1.x/graphql-admin-api/explanation.html",
    "revision": "0dfb637d13818572fb27c256c250555e"
  },
  {
    "url": "1.x/graphql-admin-api/getting-started-with-the-api.html",
    "revision": "1fba1be9462ea4d15dd99170464059de"
  },
  {
    "url": "1.x/graphql-admin-api/index.html",
    "revision": "a6ab5a5a5db505f5ef97e792daed5d88"
  },
  {
    "url": "1.x/graphql-admin-api/installation.html",
    "revision": "6fe6ca83ee9b7f30c779163f15c95c2b"
  },
  {
    "url": "1.x/graphql-admin-api/products.html",
    "revision": "d01d4f48f2a3f4a3228227c25e79e27a"
  },
  {
    "url": "1.x/graphql-admin-api/promotions.html",
    "revision": "1f8e5c8a708b80eb4040074bafe496ec"
  },
  {
    "url": "1.x/graphql-admin-api/sales.html",
    "revision": "dbc31f10817184fcf3cc9e4efbb37a44"
  },
  {
    "url": "1.x/graphql-admin-api/settings.html",
    "revision": "2cde93d9bc724c28d8847600f85d99c6"
  },
  {
    "url": "1.x/graphql-admin-api/velocity.html",
    "revision": "28b668b44a28c1a0b037ca0c76775750"
  },
  {
    "url": "1.x/graphql-shop-api/addresses.html",
    "revision": "b64c7029ee55b61e3dca7d07e1abaf06"
  },
  {
    "url": "1.x/graphql-shop-api/cart.html",
    "revision": "3d00088af73576302bf606ac35d5a667"
  },
  {
    "url": "1.x/graphql-shop-api/checkout.html",
    "revision": "151238fdfb0b02df4d73d51ecdc29f07"
  },
  {
    "url": "1.x/graphql-shop-api/compare.html",
    "revision": "b43509deee6ce0f6c6b941ac2898fbbe"
  },
  {
    "url": "1.x/graphql-shop-api/downloadable-links.html",
    "revision": "61c9134f13aec673b92abad0f8d1c210"
  },
  {
    "url": "1.x/graphql-shop-api/getting-started-with-the-api.html",
    "revision": "f7a06632cb231414b050aacefca231ca"
  },
  {
    "url": "1.x/graphql-shop-api/homepage.html",
    "revision": "2760578702bc415e99a7bb5828e82ea2"
  },
  {
    "url": "1.x/graphql-shop-api/index.html",
    "revision": "719f6c63edec5ece4bf75d0fd5eb0899"
  },
  {
    "url": "1.x/graphql-shop-api/orders.html",
    "revision": "03c622189a23e2a2cf06491a97ebb026"
  },
  {
    "url": "1.x/graphql-shop-api/reviews.html",
    "revision": "4a5098b8e36450614f0777fcf1f05177"
  },
  {
    "url": "1.x/graphql-shop-api/wishlists.html",
    "revision": "70bca3a376a73810bbf4ac11a9c01498"
  },
  {
    "url": "1.x/introduction/docker.html",
    "revision": "601e46a3a0400f8ebb14cd398895f378"
  },
  {
    "url": "1.x/introduction/index.html",
    "revision": "b9168c3001ef950150dafa5f8c795ed2"
  },
  {
    "url": "1.x/introduction/installation.html",
    "revision": "72f13f8f9cbad5074d243d732c8e8bff"
  },
  {
    "url": "1.x/introduction/requirements.html",
    "revision": "86786d9c6f46ababbb4851f92903e65c"
  },
  {
    "url": "1.x/introduction/upgrade-to-latest-bagisto.html",
    "revision": "e93106b352f0c300fa36655a573a0f72"
  },
  {
    "url": "1.x/packages/add-menu-in-admin.html",
    "revision": "33ba4d3ec91043e093f11038cdaae5dd"
  },
  {
    "url": "1.x/packages/create-acl.html",
    "revision": "14e55cef7958317ede3b4a48a21aa5cd"
  },
  {
    "url": "1.x/packages/create-custom-configuration.html",
    "revision": "be25e3f981086acc3ee000ccb41f4452"
  },
  {
    "url": "1.x/packages/create-migrations.html",
    "revision": "0a4e8e25911d81998ec299f4e095028c"
  },
  {
    "url": "1.x/packages/create-models.html",
    "revision": "e762e4384808a1dd57bf9c433b8477ea"
  },
  {
    "url": "1.x/packages/create-package.html",
    "revision": "efc83ce9cef8f2f5f718d2628738f4b9"
  },
  {
    "url": "1.x/packages/index.html",
    "revision": "9dfea58743e22ba4c9c98ac9ae65d01a"
  },
  {
    "url": "1.x/packages/store-data-through-repositories.html",
    "revision": "772650eb87350d351c691106d7399815"
  },
  {
    "url": "1.x/themes/change-email-template.html",
    "revision": "2e48dc46dbd5f5e3f426931f9c05840f"
  },
  {
    "url": "1.x/themes/create-admin-theme.html",
    "revision": "531302e9f14cc25375d5b8bc9d0f3bbf"
  },
  {
    "url": "1.x/themes/create-theme.html",
    "revision": "bb9fdfe1c2cbf2f6822a847a0349924b"
  },
  {
    "url": "1.x/themes/customize-hompepage-menu.html",
    "revision": "df620d0b38c7dff094b8073c15960ce2"
  },
  {
    "url": "1.x/themes/index.html",
    "revision": "7d46ee5eae1097396f616b97d8948328"
  },
  {
    "url": "1.x/themes/integrate-image-search-in-theme.html",
    "revision": "be7cfe2cf37c080a63569ab88fa8ebd2"
  },
  {
    "url": "1.x/themes/tracer.html",
    "revision": "1bc1290cbb17a4b1f0772614e09f24cd"
  },
  {
    "url": "1.x/translations/change-the-language-of-error-validations-on-your-store.html",
    "revision": "96a8421c6e4d84da73f7dc11f6bb5c23"
  },
  {
    "url": "1.x/translations/index.html",
    "revision": "6740fcd5033e86d526371b44b8b15242"
  },
  {
    "url": "1.x/translations/translation-based-on-locale.html",
    "revision": "7e9a84f735fbb6c5a6355bc07fc0a80f"
  },
  {
    "url": "1.x/user-guides/cart-catalog-rule.html",
    "revision": "764727fd82c69170affe4cc1a69df0b9"
  },
  {
    "url": "1.x/user-guides/cart-rule.html",
    "revision": "0713e2f4bd13db577e58b8384f89581e"
  },
  {
    "url": "1.x/user-guides/index.html",
    "revision": "2cedb9fb8b9cc6479f13debbe083e01b"
  },
  {
    "url": "1.x/user-guides/social-auth.html",
    "revision": "866ed89a1675445729d859e033f3bd91"
  },
  {
    "url": "1.x/user-guides/tax-rates.html",
    "revision": "30e568d6f8e1624e4b6a3b54f7a04978"
  },
  {
    "url": "2.x/advanced/change-email-template.html",
    "revision": "0bcd24ddceaea9692ef873ddd96de10e"
  },
  {
    "url": "2.x/advanced/create-payment-method.html",
    "revision": "b8863440152353a6e7e36e49ca63201d"
  },
  {
    "url": "2.x/advanced/create-product-type.html",
    "revision": "79ff876e96e0d3aebd6903cb959f4896"
  },
  {
    "url": "2.x/advanced/create-shipping-method.html",
    "revision": "0e64e42e56f6768a353098e98435f6db"
  },
  {
    "url": "2.x/advanced/events.html",
    "revision": "e38259d7ea9263e0b646bac95200df25"
  },
  {
    "url": "2.x/advanced/helpers.html",
    "revision": "1ee9701233715acd08c3c4c6a9b04eb8"
  },
  {
    "url": "2.x/advanced/index.html",
    "revision": "da2913e927545983862091b35bcb5180"
  },
  {
    "url": "2.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "e307b27bdd76163909f8c886f78de344"
  },
  {
    "url": "2.x/advanced/override-core-model.html",
    "revision": "e959fef19e557c37a0f6916a24735492"
  },
  {
    "url": "2.x/advanced/render-event.html",
    "revision": "f4cbebfbe47f36fbc9a1f7f1461a099d"
  },
  {
    "url": "2.x/advanced/security-practice.html",
    "revision": "f0927f5ecae80b42fcd07aa337160e5d"
  },
  {
    "url": "2.x/architecture/frontend.html",
    "revision": "6e307a9a2e2d71869c4af5b62f462745"
  },
  {
    "url": "2.x/architecture/index.html",
    "revision": "451d102bec82f487fcbe71df9b27d347"
  },
  {
    "url": "2.x/architecture/modular-design.html",
    "revision": "a09725b5aca4419e151ebfc1e08aec7e"
  },
  {
    "url": "2.x/architecture/packages.html",
    "revision": "c021d7e40d8a1c85b6fa1b5816453b93"
  },
  {
    "url": "2.x/architecture/performance.html",
    "revision": "b132c43c779731c5e6b9330a2312ac1c"
  },
  {
    "url": "2.x/architecture/repository-pattern.html",
    "revision": "7ab249e71eacf42e6f9c42a68faec6e6"
  },
  {
    "url": "2.x/architecture/theme.html",
    "revision": "08aca065d77a69a3cf5ec3a8febb4c50"
  },
  {
    "url": "2.x/deploy/index.html",
    "revision": "4bf40f5e07aa62a1b67ab44e8940a85a"
  },
  {
    "url": "2.x/introduction/docker.html",
    "revision": "cd1cb6e7d163f6d309746b84c928fa61"
  },
  {
    "url": "2.x/introduction/index.html",
    "revision": "6be6d34eae06993f2fa50014c82e8bcf"
  },
  {
    "url": "2.x/introduction/installation.html",
    "revision": "3ad34fdc3b7562d49f569e52683dbad8"
  },
  {
    "url": "2.x/introduction/requirements.html",
    "revision": "6cd697fe31b056a26a9f5c1fa4f557e7"
  },
  {
    "url": "2.x/packages/add-menu-in-admin.html",
    "revision": "791891be1316dfabc6041cb3156b19ea"
  },
  {
    "url": "2.x/packages/assets.html",
    "revision": "224606aa863b6e984886f5ab1c9c5275"
  },
  {
    "url": "2.x/packages/blade-components.html",
    "revision": "522bf28fb947a3e110dc35fb1880c812"
  },
  {
    "url": "2.x/packages/controllers.html",
    "revision": "dc638ffd8b666dd42f920f693f4b6cbb"
  },
  {
    "url": "2.x/packages/create-acl.html",
    "revision": "c9d478112aeb51ffb094fca1c2f05a72"
  },
  {
    "url": "2.x/packages/create-custom-configuration.html",
    "revision": "c4433307babdf07ddeeaa0f2b0af80d0"
  },
  {
    "url": "2.x/packages/create-migrations.html",
    "revision": "c474debe8e102d857362a07fbe07167e"
  },
  {
    "url": "2.x/packages/create-models.html",
    "revision": "c2544efea9ffe278e5ff2da5ede293db"
  },
  {
    "url": "2.x/packages/create-package.html",
    "revision": "5fd5772d243d2e979db88a2ce6d602d6"
  },
  {
    "url": "2.x/packages/customize-hompepage-menu.html",
    "revision": "ee53c65ebdff340d45b813d0a419c446"
  },
  {
    "url": "2.x/packages/datagrid.html",
    "revision": "515269b48987ddae8372f613728fb4f9"
  },
  {
    "url": "2.x/packages/index.html",
    "revision": "0e3f1eaec5800fc8df15e097e599bdc2"
  },
  {
    "url": "2.x/packages/layouts.html",
    "revision": "d5100c4fb0885fa6d6bc111b0e244177"
  },
  {
    "url": "2.x/packages/localization.html",
    "revision": "4a278d96a0d3ccb050841c18a882e1d7"
  },
  {
    "url": "2.x/packages/routes.html",
    "revision": "5645b4f64c7a2ff48cc21efe3373d77f"
  },
  {
    "url": "2.x/packages/store-data-through-repositories.html",
    "revision": "c226943b44b1a5c11483f87255c3edf8"
  },
  {
    "url": "2.x/packages/validation.html",
    "revision": "01a83044401955b1142d556634b1b71e"
  },
  {
    "url": "2.x/packages/views.html",
    "revision": "4b07256d3c643110bc0eee063fbdcdb8"
  },
  {
    "url": "2.x/prologue/contribution-guide.html",
    "revision": "e954e0485d24b7fe0b950160bddd2102"
  },
  {
    "url": "2.x/prologue/index.html",
    "revision": "2fe46596299447d74e835adae4b7593a"
  },
  {
    "url": "2.x/prologue/upgrade-guide.html",
    "revision": "06f6d50e2ec8e5cc60ee9ecff4551b85"
  },
  {
    "url": "2.x/themes/create-admin-theme.html",
    "revision": "bc4fb95c803bd31c2da641d779fcae56"
  },
  {
    "url": "2.x/themes/create-theme.html",
    "revision": "289655cdf2bb7509941de7a314c9211f"
  },
  {
    "url": "2.x/themes/index.html",
    "revision": "ad07f09e0c2e6ee6b50204ed04676189"
  },
  {
    "url": "2.x/themes/integrate-image-search-in-theme.html",
    "revision": "c881e3daf452b4505a4b56e95c6401b3"
  },
  {
    "url": "2.x/themes/notification.html",
    "revision": "87b3fe00fbcc518a455950f9a88631ad"
  },
  {
    "url": "404.html",
    "revision": "819411d68dadd9b5714b5fabc04542b4"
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
    "url": "assets/js/10.d263ab2d.js",
    "revision": "dedf2e207e885772a4d2c41683ea7fda"
  },
  {
    "url": "assets/js/100.0e433e64.js",
    "revision": "221a2bc4c4f93268b21e8b10e6260c09"
  },
  {
    "url": "assets/js/101.2388cfc9.js",
    "revision": "bc0d3be4a856dd36daee63b1e9f6fb91"
  },
  {
    "url": "assets/js/102.0ae65d85.js",
    "revision": "a458d3cb986020ec897958ea9e6c3d84"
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
    "url": "assets/js/105.8584d4df.js",
    "revision": "043b1355a6414acb32c4ee6fe6588496"
  },
  {
    "url": "assets/js/106.204b6521.js",
    "revision": "c67ae2d7d8916dc38a22c639c9802eb7"
  },
  {
    "url": "assets/js/107.acbbd1f4.js",
    "revision": "565c6cf353fdad24eb1fd37017ec15ff"
  },
  {
    "url": "assets/js/108.26b2acf9.js",
    "revision": "b861c7446a6e3796d6794e1b61bc007e"
  },
  {
    "url": "assets/js/109.db73fb7c.js",
    "revision": "3bfd1c4c0a92864540810304cab2312d"
  },
  {
    "url": "assets/js/11.e3511c0b.js",
    "revision": "3844e26963d0deef36aa6d1b099dfcbe"
  },
  {
    "url": "assets/js/110.ccc68371.js",
    "revision": "ee088f0e40288427383cdbe330cb0c1d"
  },
  {
    "url": "assets/js/111.0ad39cfa.js",
    "revision": "858fa24244ea56f61d31b34c7175e125"
  },
  {
    "url": "assets/js/112.6c99145e.js",
    "revision": "bc5818686eb632ed709c880d8b990da7"
  },
  {
    "url": "assets/js/113.5cd70541.js",
    "revision": "31bb7ac36906757a22f1a2c9a23f6a5c"
  },
  {
    "url": "assets/js/114.a0b63035.js",
    "revision": "6116e4e1f9af16b0cfc4b84a12043903"
  },
  {
    "url": "assets/js/115.b8049be0.js",
    "revision": "c8e50c3aba561dde19ba948f6f8fb40e"
  },
  {
    "url": "assets/js/116.5aea00d7.js",
    "revision": "ff14caeface9e63cb7f06d338db49afc"
  },
  {
    "url": "assets/js/117.d44b4b9c.js",
    "revision": "0440f0a582d238dbdb681500650bbd19"
  },
  {
    "url": "assets/js/118.87f42b06.js",
    "revision": "a1e6a93b08c668546d8aeda9134687f1"
  },
  {
    "url": "assets/js/119.89f677f8.js",
    "revision": "a9ffad7fe5e9ffb414b9dfcb6b2ec804"
  },
  {
    "url": "assets/js/12.0da45694.js",
    "revision": "ee1c53126e71b5d592e4e0d6ff12152f"
  },
  {
    "url": "assets/js/120.c9056b04.js",
    "revision": "2605ce4a4f95d5710e81421dd9547960"
  },
  {
    "url": "assets/js/121.d9a8d2bc.js",
    "revision": "d9a8c5fb7e310758ad9960cbb5142264"
  },
  {
    "url": "assets/js/122.855601c9.js",
    "revision": "98073d15043aa9996b51a6f8bcfc5d67"
  },
  {
    "url": "assets/js/123.72672400.js",
    "revision": "76a6b5418595c269402127e194126257"
  },
  {
    "url": "assets/js/124.bfb0e4d9.js",
    "revision": "7799d7f25ec1465b9987bd5214e2b2c0"
  },
  {
    "url": "assets/js/125.8a2bdc96.js",
    "revision": "dc6f7796cc5c274de0a05229f1ad01c0"
  },
  {
    "url": "assets/js/126.00756d01.js",
    "revision": "bf42e8900d76cd25d4b1a2b039590634"
  },
  {
    "url": "assets/js/127.78dc0a6f.js",
    "revision": "043e97d42fab0e425b05a1ff8761bf7e"
  },
  {
    "url": "assets/js/128.75af91b1.js",
    "revision": "7c841ae37f5811250424ad3bcc169560"
  },
  {
    "url": "assets/js/129.d349f696.js",
    "revision": "272aa78bb4d17ba8b0beb71f7a15c11d"
  },
  {
    "url": "assets/js/13.4776de2d.js",
    "revision": "a6b519c93488dc07394ed67dd279da1a"
  },
  {
    "url": "assets/js/130.123cbbe7.js",
    "revision": "38d897003f42f53bcc68153c2e1b7482"
  },
  {
    "url": "assets/js/131.220603b7.js",
    "revision": "9bd819903c517c2641328820fff32ba0"
  },
  {
    "url": "assets/js/132.fdd5ca53.js",
    "revision": "5e9c4f75a2a4495ba411de103ddcb3e5"
  },
  {
    "url": "assets/js/133.9f283471.js",
    "revision": "f11e2d57be95a5c0fc1c9f50eef4853b"
  },
  {
    "url": "assets/js/134.6c7411fd.js",
    "revision": "d25caa69041ebde95c1ab5dfa7678803"
  },
  {
    "url": "assets/js/135.9c13c886.js",
    "revision": "df4540d648f2c0be90b6ce5042d09e6b"
  },
  {
    "url": "assets/js/136.7107a1b2.js",
    "revision": "c25348ccdd1afb8ff8769fc396645d05"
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
    "url": "assets/js/139.0eba23f1.js",
    "revision": "afa90d6a5c2c02131d377083795c8279"
  },
  {
    "url": "assets/js/14.e809bf9b.js",
    "revision": "2df5cf24be7b4ebe3f6b08239f184dd8"
  },
  {
    "url": "assets/js/140.41761276.js",
    "revision": "9ecb4512fdcd71fe0f262fe03ffefb2b"
  },
  {
    "url": "assets/js/141.c07cf8e6.js",
    "revision": "71cfa2ca2e38c25ae5e9c02e02e33875"
  },
  {
    "url": "assets/js/142.ac71760d.js",
    "revision": "ae42901c00b6f3d33c01b87934edfc5a"
  },
  {
    "url": "assets/js/143.5843ae1b.js",
    "revision": "619641dc05a927ffbd9e8650f7917423"
  },
  {
    "url": "assets/js/144.f91a79d9.js",
    "revision": "a678c19ff41815cbdbab1a5b80d14e66"
  },
  {
    "url": "assets/js/145.45574e94.js",
    "revision": "5edc1c0ba51a79e7c3bb9216bd11a624"
  },
  {
    "url": "assets/js/146.e51aa531.js",
    "revision": "e2d903d0e649cc3a9cdec6a8042998fc"
  },
  {
    "url": "assets/js/147.9b906f2d.js",
    "revision": "90d7dd96b44b7042494e4bb97469bb26"
  },
  {
    "url": "assets/js/148.e1a0f13b.js",
    "revision": "82f98604acd0e208b436ce96d2083a54"
  },
  {
    "url": "assets/js/149.19582a3f.js",
    "revision": "a9385d908791e2b2178d94b4ea28ebe9"
  },
  {
    "url": "assets/js/15.64f05d64.js",
    "revision": "213335720c9c76d8e70ce4b1d48f79aa"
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
    "url": "assets/js/152.9c14048f.js",
    "revision": "6134ac84aeab7737997c77e6bb33f7cb"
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
    "url": "assets/js/155.7294003f.js",
    "revision": "f8c6033d886f1d81511e6728f1353348"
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
    "url": "assets/js/158.daad4c7f.js",
    "revision": "afad5789088c0b622020f3d33006bde0"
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
    "url": "assets/js/161.e7b563eb.js",
    "revision": "f8b69e5f28aae053ffbf9e1003f627d2"
  },
  {
    "url": "assets/js/162.a0a9f5c7.js",
    "revision": "65a80fd48fbe0819881dee7c3c702ed4"
  },
  {
    "url": "assets/js/163.e58ddc07.js",
    "revision": "b1abaa0cb1d5f3439f1f84181fe5b797"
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
    "url": "assets/js/166.9bc79141.js",
    "revision": "513af3ec75521aa06d30476acd38b2d0"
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
    "url": "assets/js/169.39ac806a.js",
    "revision": "0c998af0ae96d2a40514ee5f1d54c304"
  },
  {
    "url": "assets/js/17.2d3a07ff.js",
    "revision": "8c92dbf568201c38d531cf6f5e47b23f"
  },
  {
    "url": "assets/js/170.33a81ba7.js",
    "revision": "f31b2f23a0f01893da41b7becc98796b"
  },
  {
    "url": "assets/js/171.adc746e4.js",
    "revision": "4165f7b8866fcf1246e47ae29bf4e191"
  },
  {
    "url": "assets/js/172.a44ba132.js",
    "revision": "c475bde544a52b4f1767f14f5bceb865"
  },
  {
    "url": "assets/js/173.1f4ac6bb.js",
    "revision": "3aeb9e397dab08ec1f98a79851ec48c9"
  },
  {
    "url": "assets/js/174.dfb856ba.js",
    "revision": "2f7d291d42801b1e3bfe71928c295e0b"
  },
  {
    "url": "assets/js/175.e7cf9733.js",
    "revision": "dbc5e91a718f7f48c50b7af126b9ac9f"
  },
  {
    "url": "assets/js/176.abf45fa9.js",
    "revision": "19763440aa6f19d1da3bc90fcdd0d588"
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
    "url": "assets/js/179.3521cf81.js",
    "revision": "98e9ab79b05a2d237465ce7939d91eb7"
  },
  {
    "url": "assets/js/18.ff51f212.js",
    "revision": "092264dcd664539e2a66e92705aef76b"
  },
  {
    "url": "assets/js/180.149675ca.js",
    "revision": "63911b22925a434c7e6a643de555e37f"
  },
  {
    "url": "assets/js/181.6ba43c32.js",
    "revision": "beaec6a59219e232beb932f5ab9930c0"
  },
  {
    "url": "assets/js/182.8e843d4e.js",
    "revision": "ce38356d012f8675a403486df267560a"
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
    "url": "assets/js/185.6604d0e4.js",
    "revision": "26d08b38d17080ed77a2b19bb05090d1"
  },
  {
    "url": "assets/js/186.84a7d9f5.js",
    "revision": "efa84c1f5981abe5f5e6739c671dddc9"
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
    "url": "assets/js/19.eefcc17a.js",
    "revision": "9dcb9095427b8b9457fa71fc72995ef8"
  },
  {
    "url": "assets/js/2.618a7ab8.js",
    "revision": "8cfc5729fdfc3aeb28d25156f1286f49"
  },
  {
    "url": "assets/js/20.f011ed43.js",
    "revision": "4a3dabf24f0917aacc2157751d439d0c"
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
    "url": "assets/js/23.c3503fc9.js",
    "revision": "8eb739d46253e6cc0265da3fde21fc28"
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
    "url": "assets/js/26.58d0e7bc.js",
    "revision": "d0c033767c5ccfc302d974112e8d522f"
  },
  {
    "url": "assets/js/27.7ec7a9ed.js",
    "revision": "9ed4d4cd7258000f1e8f6f82e3d105a5"
  },
  {
    "url": "assets/js/28.5cbf5db3.js",
    "revision": "d3fcfc3fe0bfa7101383a13d72b992f6"
  },
  {
    "url": "assets/js/29.14e6e439.js",
    "revision": "e2471e0e266b04bae55bc41033c7742b"
  },
  {
    "url": "assets/js/3.7b6113e5.js",
    "revision": "f265dd075ffd427343aee5abf3318808"
  },
  {
    "url": "assets/js/30.7d951b75.js",
    "revision": "27b6d395e92912df3269c8d7c70daa0e"
  },
  {
    "url": "assets/js/31.7bed18ff.js",
    "revision": "9e1914c578bc3257ceaf7cc8eac87233"
  },
  {
    "url": "assets/js/32.8de41028.js",
    "revision": "a451f55550c3b2828610a82e48d294e5"
  },
  {
    "url": "assets/js/33.fc547de5.js",
    "revision": "a0ed34fb4cb6acbca774c587a3128b78"
  },
  {
    "url": "assets/js/34.a89b92f9.js",
    "revision": "4337e48a9eee0a395a5a63d2c8faaba1"
  },
  {
    "url": "assets/js/35.33558563.js",
    "revision": "b542a68e0a463d2623b519ad16417626"
  },
  {
    "url": "assets/js/36.27397df9.js",
    "revision": "34af2623d3996f38cca0675ddc5ac066"
  },
  {
    "url": "assets/js/37.ddfda5df.js",
    "revision": "00320361a0b39defc4bf78bd978fa4a9"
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
    "url": "assets/js/4.37e95573.js",
    "revision": "2d3d0e39bd2446d0dbf15807a08ce7b2"
  },
  {
    "url": "assets/js/40.86ce1428.js",
    "revision": "b15ec4d54be6974ce25097f325120bae"
  },
  {
    "url": "assets/js/41.2a2bcf63.js",
    "revision": "762d5bf833d003b375c6fd99fda27054"
  },
  {
    "url": "assets/js/42.6c0d6a92.js",
    "revision": "dd2e0c459f27ddbb50d76b59611b9033"
  },
  {
    "url": "assets/js/43.b73c845f.js",
    "revision": "4bd6e8401554375066adf9508c776e99"
  },
  {
    "url": "assets/js/44.c68563c8.js",
    "revision": "5c2b87b799442e793c439a24cc880995"
  },
  {
    "url": "assets/js/45.fe4f4dbb.js",
    "revision": "8ce90ec8af03efb19617c6c449eee153"
  },
  {
    "url": "assets/js/46.3ab955f1.js",
    "revision": "a9726c9bf3ac127c9e8767958ea4afb7"
  },
  {
    "url": "assets/js/47.7bc9282c.js",
    "revision": "c8ff1df97dcf115fbaa14507b7cca6b1"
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
    "url": "assets/js/5.66fd9d37.js",
    "revision": "25b7acca5a3a031f4b127083fb63fbc2"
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
    "url": "assets/js/55.84a0dfa7.js",
    "revision": "f461d09afd6aadecbdbb2f0152c9bffc"
  },
  {
    "url": "assets/js/56.faa85996.js",
    "revision": "7e7b1232a469cdb9a0fab20b5a18615e"
  },
  {
    "url": "assets/js/57.08bbbe36.js",
    "revision": "23f61a8e4691a24c32339970f5a63a1c"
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
    "url": "assets/js/6.4c75703c.js",
    "revision": "077de722252a2f5cc164a1b47348bb0e"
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
    "url": "assets/js/65.9d905810.js",
    "revision": "f5039777ed57a976f40e09cb6f00f856"
  },
  {
    "url": "assets/js/66.7101cc5a.js",
    "revision": "11717757185c042be217a2ec18ea4825"
  },
  {
    "url": "assets/js/67.330c53b4.js",
    "revision": "7e7b85c79ca6d84c471e19be8088a431"
  },
  {
    "url": "assets/js/68.6c58381f.js",
    "revision": "cbda7aa441c2f59226553ad50383a528"
  },
  {
    "url": "assets/js/69.bace815e.js",
    "revision": "a2bdd16c1b3b4d32d13804a5d5afa487"
  },
  {
    "url": "assets/js/7.dd2b2328.js",
    "revision": "9eff003cce650165a2ff8e8fdbf951f8"
  },
  {
    "url": "assets/js/70.43a0a45a.js",
    "revision": "bd8168708e333e74b32cdad3d47101cb"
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
    "url": "assets/js/83.f283b59f.js",
    "revision": "f2f6ef0baa23eccd9584d7977df42772"
  },
  {
    "url": "assets/js/84.4c502be5.js",
    "revision": "0f7585a24efd2ce7e101558900244561"
  },
  {
    "url": "assets/js/85.10ef0be0.js",
    "revision": "a4afc53a564dd39fb80667d82ce65078"
  },
  {
    "url": "assets/js/86.9a349443.js",
    "revision": "e609478cd03c9864f77ee3e3a749f586"
  },
  {
    "url": "assets/js/87.53359d44.js",
    "revision": "8b192b4cdae7c5533daddb50c5077a37"
  },
  {
    "url": "assets/js/88.728991dd.js",
    "revision": "2c86e57c2826c3d023ce7fbf7e43f75a"
  },
  {
    "url": "assets/js/89.5f0f0685.js",
    "revision": "1b7d4382cb903bbf216b26c1c9768a30"
  },
  {
    "url": "assets/js/9.29683c07.js",
    "revision": "90b9a4a5b92753aed4202764694ed00d"
  },
  {
    "url": "assets/js/90.26980774.js",
    "revision": "adfa61549200c466763cbaf93540da73"
  },
  {
    "url": "assets/js/91.f14bee45.js",
    "revision": "ffbff92a250961dcd3480812f2a50c4b"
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
    "url": "assets/js/94.1ea654d5.js",
    "revision": "e508d36762d1878246ade40732064e1c"
  },
  {
    "url": "assets/js/95.4b8e4f81.js",
    "revision": "3674c755ad6334c7f5b8ff659fa8fd42"
  },
  {
    "url": "assets/js/96.cd72f5ac.js",
    "revision": "53667fe18c8ee53262326464330ea41d"
  },
  {
    "url": "assets/js/97.52079f1d.js",
    "revision": "18cb8217fc52a6b382ed81f7301c6e72"
  },
  {
    "url": "assets/js/98.f5047f58.js",
    "revision": "959ab170f5935861fa5cfec22e615ad1"
  },
  {
    "url": "assets/js/99.1add29d1.js",
    "revision": "706f15d02c417df15b8aa2e05c162a27"
  },
  {
    "url": "assets/js/app.24bfb006.js",
    "revision": "0498d2fa39d10dee8ee5d877dc187297"
  },
  {
    "url": "index.html",
    "revision": "d49461dbf69a8a5f6804f8b978b02ef6"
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
