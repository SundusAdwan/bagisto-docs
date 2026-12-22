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
    "revision": "498d57d1f59355f22e0635f709b578b2"
  },
  {
    "url": "1.5.x/advanced/create-payment-method.html",
    "revision": "486dff5d0d8437d3a6538cd67938dc31"
  },
  {
    "url": "1.5.x/advanced/create-product-type.html",
    "revision": "1767500c38a525ad4d2526639161af9b"
  },
  {
    "url": "1.5.x/advanced/create-shipping-method.html",
    "revision": "03692fa8819954948cdf30924565d5d9"
  },
  {
    "url": "1.5.x/advanced/events.html",
    "revision": "b4be9be5c393f2ea1d0428da3e8bb5d0"
  },
  {
    "url": "1.5.x/advanced/helpers.html",
    "revision": "2f796e2fa9c67333ce696f02d57a1b65"
  },
  {
    "url": "1.5.x/advanced/index.html",
    "revision": "5ecbda757edc88fc96316acfd363e421"
  },
  {
    "url": "1.5.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "5167f8da1cc7914ae3cf112e5059a529"
  },
  {
    "url": "1.5.x/advanced/override-core-model.html",
    "revision": "4197653ce527b2f152996f4f1d451abb"
  },
  {
    "url": "1.5.x/advanced/render-event.html",
    "revision": "f64b44990b0ee3a25b2025c5b6b74eec"
  },
  {
    "url": "1.5.x/advanced/security-practice.html",
    "revision": "44c9cbc291a0b50f7a7f326c66b44d77"
  },
  {
    "url": "1.5.x/architecture/frontend.html",
    "revision": "1ed2d1a14971b820f497a569f8663d82"
  },
  {
    "url": "1.5.x/architecture/index.html",
    "revision": "5444eb180fe20ed98f99212626f57ea4"
  },
  {
    "url": "1.5.x/architecture/modular-design.html",
    "revision": "1c9f106d1e59f896f256f507cc671c0f"
  },
  {
    "url": "1.5.x/architecture/packages.html",
    "revision": "d063bf41b928ac55796bb659ddcc1d32"
  },
  {
    "url": "1.5.x/architecture/performance.html",
    "revision": "04371d9d3d6820aa88ff95267aace5cb"
  },
  {
    "url": "1.5.x/architecture/repository-pattern.html",
    "revision": "1f4217644397ad60f9d2c56dfe85ccbb"
  },
  {
    "url": "1.5.x/architecture/theme.html",
    "revision": "42d2fdcbb604c9022fc02f973af43b2e"
  },
  {
    "url": "1.5.x/deploy/index.html",
    "revision": "4d8c2e270f0e4ebe76d2f06777a56119"
  },
  {
    "url": "1.5.x/introduction/docker.html",
    "revision": "82edd727f7e2aa8a8200cd53000fe0e7"
  },
  {
    "url": "1.5.x/introduction/index.html",
    "revision": "3f22fe4e8fa5a0c4a453fd645babaf9b"
  },
  {
    "url": "1.5.x/introduction/installation.html",
    "revision": "642a39d2923ed33ac1c42ed238616145"
  },
  {
    "url": "1.5.x/introduction/requirements.html",
    "revision": "b7bb4f69fbe5df609126904a98af4fb0"
  },
  {
    "url": "1.5.x/packages/add-menu-in-admin.html",
    "revision": "c3d40f21f19f8002aef01e439be360c2"
  },
  {
    "url": "1.5.x/packages/assets.html",
    "revision": "0039a26e41d7db2d598e0a7325b3f040"
  },
  {
    "url": "1.5.x/packages/controllers.html",
    "revision": "6f9d388cc585ab56b95a3120bf1e526b"
  },
  {
    "url": "1.5.x/packages/create-acl.html",
    "revision": "9ce58e9d4b5575c445197a20aa370a2c"
  },
  {
    "url": "1.5.x/packages/create-custom-configuration.html",
    "revision": "257f2ef8108a289e449cee962f2a14bd"
  },
  {
    "url": "1.5.x/packages/create-migrations.html",
    "revision": "b56e5bde1d4d04c9021b89de9d0946e0"
  },
  {
    "url": "1.5.x/packages/create-models.html",
    "revision": "86fb557361145278fef4e36bcdecb99e"
  },
  {
    "url": "1.5.x/packages/create-package.html",
    "revision": "759d1963e4749e687eacedbaa76da710"
  },
  {
    "url": "1.5.x/packages/customize-hompepage-menu.html",
    "revision": "154b493918359ca9187f13729612b948"
  },
  {
    "url": "1.5.x/packages/datagrid.html",
    "revision": "1caccc9e2b8e51fcb5bcf29e5ef8511a"
  },
  {
    "url": "1.5.x/packages/index.html",
    "revision": "2e8f63651c6a50fb5b33f5c342b8a6d6"
  },
  {
    "url": "1.5.x/packages/layouts.html",
    "revision": "cd65bbc679861a8d80afe892b84d7048"
  },
  {
    "url": "1.5.x/packages/localization.html",
    "revision": "c8011c6f4c373c33b4351e1621b3ce6e"
  },
  {
    "url": "1.5.x/packages/routes.html",
    "revision": "a302c4d0e574588c0429134159c7fcdc"
  },
  {
    "url": "1.5.x/packages/store-data-through-repositories.html",
    "revision": "60b018898cbd28e278fb0e451603b0f1"
  },
  {
    "url": "1.5.x/packages/validation.html",
    "revision": "f8ba0feeda1e92c8e602639c49535c48"
  },
  {
    "url": "1.5.x/packages/views.html",
    "revision": "3c05340c4b0e27beff18176d84713174"
  },
  {
    "url": "1.5.x/prologue/contribution-guide.html",
    "revision": "91daa62c902bdc1d549bd5d5a633a881"
  },
  {
    "url": "1.5.x/prologue/index.html",
    "revision": "880a8859ab7123a4145d47aa3a3ef244"
  },
  {
    "url": "1.5.x/prologue/upgrade-guide.html",
    "revision": "0cc17922ab60c8a3749d0334f217a679"
  },
  {
    "url": "1.5.x/themes/create-admin-theme.html",
    "revision": "c49dee8469ade30e66989752592f9e9c"
  },
  {
    "url": "1.5.x/themes/create-theme.html",
    "revision": "14d3edb9295519f82b95e19b6c095220"
  },
  {
    "url": "1.5.x/themes/index.html",
    "revision": "ca243b71d026ada4c37c574d519ad4db"
  },
  {
    "url": "1.5.x/themes/integrate-image-search-in-theme.html",
    "revision": "0802ec594bc288a35e5bad538bcd3429"
  },
  {
    "url": "1.5.x/themes/notification.html",
    "revision": "c568cd314e2008f0996a2cf65728873c"
  },
  {
    "url": "1.x/admin-theme/index.html",
    "revision": "823f5bea2604721fe82db14a356c817b"
  },
  {
    "url": "1.x/admin-theme/notification.html",
    "revision": "7621085acf0930b81e2b99803222c4bb"
  },
  {
    "url": "1.x/advanced/create-payment-method.html",
    "revision": "7ed587ed7d028680366532cf172b3966"
  },
  {
    "url": "1.x/advanced/create-product-type.html",
    "revision": "1885be175b3fa02318469fc564f23ee3"
  },
  {
    "url": "1.x/advanced/create-shipping-method.html",
    "revision": "aeb708c4e99389b857c077e8301fa62b"
  },
  {
    "url": "1.x/advanced/datagrid.html",
    "revision": "4afab62b79dbd2d97ed5e00834b1cbf9"
  },
  {
    "url": "1.x/advanced/events.html",
    "revision": "dce73956460ff1c309e633b3663bd7b9"
  },
  {
    "url": "1.x/advanced/helpers.html",
    "revision": "84648b7cd72287680379281d1dfa3050"
  },
  {
    "url": "1.x/advanced/index.html",
    "revision": "0a6cf5f63d0ee225e4370dbcfcab2b2c"
  },
  {
    "url": "1.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "d076044210c81017c4bba245ab2b063d"
  },
  {
    "url": "1.x/advanced/override-core-model.html",
    "revision": "498ef0c592bf83059906ef4f9e281d32"
  },
  {
    "url": "1.x/advanced/render-event.html",
    "revision": "30d3861c5a244e7dcb3455db85026108"
  },
  {
    "url": "1.x/advanced/security-practice.html",
    "revision": "fa683f3eb2bcf42b0adf66241948870a"
  },
  {
    "url": "1.x/api/addresses.html",
    "revision": "3433f7099b910a8fcc6dccffe7fa252f"
  },
  {
    "url": "1.x/api/attribute-families.html",
    "revision": "7177cb331baf21e6eedc25bf75ac6c13"
  },
  {
    "url": "1.x/api/attributes.html",
    "revision": "2be2e5ea4e1df48506d7ca4595f71da1"
  },
  {
    "url": "1.x/api/cart.html",
    "revision": "6293e5cbac47240542cbf50a749d8384"
  },
  {
    "url": "1.x/api/categories.html",
    "revision": "84e3584c59bbc1d5f393c57601087cf0"
  },
  {
    "url": "1.x/api/customers.html",
    "revision": "b5dfb3f36d4edd7751318ee03d977ebf"
  },
  {
    "url": "1.x/api/explanation.html",
    "revision": "6d9a6dc6dda9e5dae49ecfc67ced27f5"
  },
  {
    "url": "1.x/api/getting-started-with-the-api.html",
    "revision": "a03707f9278f95a990ae64ec5318cf81"
  },
  {
    "url": "1.x/api/index.html",
    "revision": "4dd6450b5e7403c5673c857fc11bd1d1"
  },
  {
    "url": "1.x/api/invoices.html",
    "revision": "eb8d0c37603a13f2c99223e0db696e75"
  },
  {
    "url": "1.x/api/locales.html",
    "revision": "52d9f03ef6e31e601169e27aa8032fc6"
  },
  {
    "url": "1.x/api/orders.html",
    "revision": "b9a63ecdfb2488874797b19477c2ff10"
  },
  {
    "url": "1.x/api/products.html",
    "revision": "bf6fe17a39758efba85f93ae57df5057"
  },
  {
    "url": "1.x/api/reviews.html",
    "revision": "53b119c8e227edf60d0d3b1e4077e92d"
  },
  {
    "url": "1.x/api/shipments.html",
    "revision": "c055a0ac3c10f67383329c49d6c87935"
  },
  {
    "url": "1.x/api/transactions.html",
    "revision": "c54f668147eea86e8a5ec57f7df7e4c0"
  },
  {
    "url": "1.x/api/wishlists.html",
    "revision": "b4699109310f1c484eea4741ee918d40"
  },
  {
    "url": "1.x/deploy/index.html",
    "revision": "6cfa8f20c61efd28bf118971db43050b"
  },
  {
    "url": "1.x/graphql-admin-api/attribute-families.html",
    "revision": "cedefded281c44ce0de92fbebab457ed"
  },
  {
    "url": "1.x/graphql-admin-api/attribute-groups.html",
    "revision": "14d96b5a0c6c65fe14911c5fb4bd55e1"
  },
  {
    "url": "1.x/graphql-admin-api/attributes.html",
    "revision": "8d600276005e4a3829b836db13f96299"
  },
  {
    "url": "1.x/graphql-admin-api/categories.html",
    "revision": "c631455b19787f56a01accca2a2d53c2"
  },
  {
    "url": "1.x/graphql-admin-api/cms.html",
    "revision": "815f7f2b819495d925e5a8ff23c74bb3"
  },
  {
    "url": "1.x/graphql-admin-api/customers.html",
    "revision": "9336696ea848f2d7cbc5182525560b33"
  },
  {
    "url": "1.x/graphql-admin-api/explanation.html",
    "revision": "2ebb31ef94765e54d9c16be18ed6c438"
  },
  {
    "url": "1.x/graphql-admin-api/getting-started-with-the-api.html",
    "revision": "9e5b8d0b3aa08a51db8a85569d540fa0"
  },
  {
    "url": "1.x/graphql-admin-api/index.html",
    "revision": "83aa84ca97ae5a6abb1cc65885c41ddc"
  },
  {
    "url": "1.x/graphql-admin-api/installation.html",
    "revision": "16897266bb46d0e97afeb315629335a5"
  },
  {
    "url": "1.x/graphql-admin-api/products.html",
    "revision": "88fa853694ec4b2aea45b9df2dc0189c"
  },
  {
    "url": "1.x/graphql-admin-api/promotions.html",
    "revision": "2d0c10d2879d1c569ab7fc2a7d432ce7"
  },
  {
    "url": "1.x/graphql-admin-api/sales.html",
    "revision": "2cd539769a45ed013593e74637b80ec0"
  },
  {
    "url": "1.x/graphql-admin-api/settings.html",
    "revision": "7fd9a2b6d29f075df95485377cbe029a"
  },
  {
    "url": "1.x/graphql-admin-api/velocity.html",
    "revision": "6c66d7907ac9e60363fcbdcad91ecec1"
  },
  {
    "url": "1.x/graphql-shop-api/addresses.html",
    "revision": "a13bfa9db9a16e80806de972e68c8219"
  },
  {
    "url": "1.x/graphql-shop-api/cart.html",
    "revision": "82bfd69fb58df2064d4a126ada583785"
  },
  {
    "url": "1.x/graphql-shop-api/checkout.html",
    "revision": "cbc5ad46a2b2cb1fa630a7b3a5eca6a1"
  },
  {
    "url": "1.x/graphql-shop-api/compare.html",
    "revision": "4a4b95cdc95122f129673aeaf50dc4b0"
  },
  {
    "url": "1.x/graphql-shop-api/downloadable-links.html",
    "revision": "e372c81c54880e758c125fe80065adab"
  },
  {
    "url": "1.x/graphql-shop-api/getting-started-with-the-api.html",
    "revision": "147599d0a3c06dffc2c12a2135407423"
  },
  {
    "url": "1.x/graphql-shop-api/homepage.html",
    "revision": "cc07690af1346564ff2b64cf77999b18"
  },
  {
    "url": "1.x/graphql-shop-api/index.html",
    "revision": "91fb9540f8200b16f42614d820f8f398"
  },
  {
    "url": "1.x/graphql-shop-api/orders.html",
    "revision": "7c1aa8d112d9a58a6df198fc103de403"
  },
  {
    "url": "1.x/graphql-shop-api/reviews.html",
    "revision": "cadb6b5a32bd0e5b72aff7d83b65e839"
  },
  {
    "url": "1.x/graphql-shop-api/wishlists.html",
    "revision": "70d31616c0d36d371e39d2786f9e6d71"
  },
  {
    "url": "1.x/introduction/docker.html",
    "revision": "b11729542ec9837748a7b073e9738e85"
  },
  {
    "url": "1.x/introduction/index.html",
    "revision": "3ba7734b0f6e610c02fa37d41665823b"
  },
  {
    "url": "1.x/introduction/installation.html",
    "revision": "eefc18bc583c130f38cad5c88e003c33"
  },
  {
    "url": "1.x/introduction/requirements.html",
    "revision": "083540630a496ff459a81cfe4993a0b2"
  },
  {
    "url": "1.x/introduction/upgrade-to-latest-bagisto.html",
    "revision": "ff586baef8335f72fec3bc798ed526d7"
  },
  {
    "url": "1.x/packages/add-menu-in-admin.html",
    "revision": "aacb60321ee88865916643ffdd95fbde"
  },
  {
    "url": "1.x/packages/create-acl.html",
    "revision": "8f3079151c222d2f14e4c4e4a70c047c"
  },
  {
    "url": "1.x/packages/create-custom-configuration.html",
    "revision": "9e121ca01cb15bbb6736f27dcf982104"
  },
  {
    "url": "1.x/packages/create-migrations.html",
    "revision": "35c04a584187c9be1de95fc4270180a1"
  },
  {
    "url": "1.x/packages/create-models.html",
    "revision": "d89d8915c35ed6daa96f6d3bf5fdac28"
  },
  {
    "url": "1.x/packages/create-package.html",
    "revision": "a8c7405be5143b97869246a3fe82b74f"
  },
  {
    "url": "1.x/packages/index.html",
    "revision": "501079a9b450659446940505821f1107"
  },
  {
    "url": "1.x/packages/store-data-through-repositories.html",
    "revision": "1d757a9969ac57a340d6a8988b5b5d9a"
  },
  {
    "url": "1.x/themes/change-email-template.html",
    "revision": "9cf996fff33694200a29c1e5fce5f965"
  },
  {
    "url": "1.x/themes/create-admin-theme.html",
    "revision": "8c3db361aeef259d6ef288ed6450ce97"
  },
  {
    "url": "1.x/themes/create-theme.html",
    "revision": "2e480676b0c1e0c34bd8627bc0ccf860"
  },
  {
    "url": "1.x/themes/customize-hompepage-menu.html",
    "revision": "981fa9333227191241dd0d0ac07d8e9c"
  },
  {
    "url": "1.x/themes/index.html",
    "revision": "7c3ee1e3dd8e945a18c413511f840d95"
  },
  {
    "url": "1.x/themes/integrate-image-search-in-theme.html",
    "revision": "26de8e49d6bebe1b21abe6ab43dbed9f"
  },
  {
    "url": "1.x/themes/tracer.html",
    "revision": "4c3972ed939cd4bc594d23edca77bd02"
  },
  {
    "url": "1.x/translations/change-the-language-of-error-validations-on-your-store.html",
    "revision": "52acd5e4284171791af67649cad0db3c"
  },
  {
    "url": "1.x/translations/index.html",
    "revision": "5328ffc33f3613749e3ef54fbf00b622"
  },
  {
    "url": "1.x/translations/translation-based-on-locale.html",
    "revision": "1bd84c43c7a369f5c648057885fdcc40"
  },
  {
    "url": "1.x/user-guides/cart-catalog-rule.html",
    "revision": "220fdbdbc450fcf1691c86f7729a532c"
  },
  {
    "url": "1.x/user-guides/cart-rule.html",
    "revision": "bdfc152517b100da5455149e76b2133a"
  },
  {
    "url": "1.x/user-guides/index.html",
    "revision": "f91790fe04e27f4506a2368f49901f6f"
  },
  {
    "url": "1.x/user-guides/social-auth.html",
    "revision": "d36cd6306dad0f4c4f949b69c34bfee3"
  },
  {
    "url": "1.x/user-guides/tax-rates.html",
    "revision": "d05f6fbd684b7fd6f60df806527f279b"
  },
  {
    "url": "2.x/advanced/change-email-template.html",
    "revision": "57d3e33074da4a6cdf63f41fb729886c"
  },
  {
    "url": "2.x/advanced/create-payment-method.html",
    "revision": "e88460148d5f3866ebb23c851c4af559"
  },
  {
    "url": "2.x/advanced/create-product-type.html",
    "revision": "789aba718f2dae26a6bfbcc9cb606937"
  },
  {
    "url": "2.x/advanced/create-shipping-method.html",
    "revision": "808e4738b819349bf459cf4e0a4d3432"
  },
  {
    "url": "2.x/advanced/events.html",
    "revision": "ccb541dae188a748320a98dbc7f11e1e"
  },
  {
    "url": "2.x/advanced/helpers.html",
    "revision": "1f63e8528349c55fa03a4b8cb2e4b88f"
  },
  {
    "url": "2.x/advanced/index.html",
    "revision": "c8c53aa22a0e95e864f24b27234f05bc"
  },
  {
    "url": "2.x/advanced/indexing-products-to-elasticsearch.html",
    "revision": "26a09d7e2ede7edb86d7907e218a7d76"
  },
  {
    "url": "2.x/advanced/override-core-model.html",
    "revision": "76e0decd047b47621bfee3f9a42b5366"
  },
  {
    "url": "2.x/advanced/render-event.html",
    "revision": "1752202dff967b8fa2f9639e7a2c89e4"
  },
  {
    "url": "2.x/advanced/security-practice.html",
    "revision": "af6d54d5a06aa13045c7035cd04797df"
  },
  {
    "url": "2.x/architecture/frontend.html",
    "revision": "79fe2eb38fb4af79616b0f973de2a2b7"
  },
  {
    "url": "2.x/architecture/index.html",
    "revision": "9a965ec89b4524693bcf35964ed84096"
  },
  {
    "url": "2.x/architecture/modular-design.html",
    "revision": "5af724b788d949e5d13998c26766e853"
  },
  {
    "url": "2.x/architecture/packages.html",
    "revision": "2555169d8166bbb4f75b0e6ab78aae6e"
  },
  {
    "url": "2.x/architecture/performance.html",
    "revision": "67924237d1a760e4636d4c92f6c51387"
  },
  {
    "url": "2.x/architecture/repository-pattern.html",
    "revision": "0745a8651b57b1b7487e3a50886c5b29"
  },
  {
    "url": "2.x/architecture/theme.html",
    "revision": "9839894e65410a69f380d124dda5a001"
  },
  {
    "url": "2.x/deploy/index.html",
    "revision": "30ccf044dabde776943c0a83f2dad8cd"
  },
  {
    "url": "2.x/introduction/docker.html",
    "revision": "f9433255d981b75188ae6dd4362f538b"
  },
  {
    "url": "2.x/introduction/index.html",
    "revision": "d4e65cf19a53006177749308b40721f3"
  },
  {
    "url": "2.x/introduction/installation.html",
    "revision": "c9f86eade7020f0a0671c635c1f8caa0"
  },
  {
    "url": "2.x/introduction/requirements.html",
    "revision": "f30652e70bb535a7d6acdfa9bb25b6b0"
  },
  {
    "url": "2.x/packages/add-menu-in-admin.html",
    "revision": "c1426dbc5ab4f78e09fbed4c94019da8"
  },
  {
    "url": "2.x/packages/assets.html",
    "revision": "d4775555823c1c7c75fbc0048cac1ce4"
  },
  {
    "url": "2.x/packages/blade-components.html",
    "revision": "883b11f8544b9a0eac41ed760c60c314"
  },
  {
    "url": "2.x/packages/controllers.html",
    "revision": "a0589617257c13769a675f3b8caa3f4e"
  },
  {
    "url": "2.x/packages/create-acl.html",
    "revision": "7f5ceb6a65566ccabd0d7cb583ca0fcc"
  },
  {
    "url": "2.x/packages/create-custom-configuration.html",
    "revision": "4b7ec454eb7f52da4bd4e793907c4621"
  },
  {
    "url": "2.x/packages/create-migrations.html",
    "revision": "e495151d7d0d5615d9a27168d54ba60f"
  },
  {
    "url": "2.x/packages/create-models.html",
    "revision": "adb43fed9efb7f10517b8c665d930816"
  },
  {
    "url": "2.x/packages/create-package.html",
    "revision": "baa24b71b10cd447cbcfc7fd959f9eef"
  },
  {
    "url": "2.x/packages/customize-hompepage-menu.html",
    "revision": "180cfb3cfffe2962c6f3bb4c72a5aa48"
  },
  {
    "url": "2.x/packages/datagrid.html",
    "revision": "9eabe069a2870a9d86871487fb221225"
  },
  {
    "url": "2.x/packages/index.html",
    "revision": "9e1b19f1051daf5949214f1241d31259"
  },
  {
    "url": "2.x/packages/layouts.html",
    "revision": "2ffaded8724c78aea6642c063f1fe4fe"
  },
  {
    "url": "2.x/packages/localization.html",
    "revision": "94d1008e88190865e979a31284e5dc8d"
  },
  {
    "url": "2.x/packages/routes.html",
    "revision": "c262f047e97eba5ea66a99f807f1874b"
  },
  {
    "url": "2.x/packages/store-data-through-repositories.html",
    "revision": "8d82d685d60332a6a6313af9c22b06dd"
  },
  {
    "url": "2.x/packages/validation.html",
    "revision": "c929eabfda03f91efbfeed21af76eee6"
  },
  {
    "url": "2.x/packages/views.html",
    "revision": "d5064b8a6ba94c1151b8649d0566f707"
  },
  {
    "url": "2.x/prologue/contribution-guide.html",
    "revision": "5b70a8d29cbceca51d1e9d9dde926806"
  },
  {
    "url": "2.x/prologue/index.html",
    "revision": "2682f9460db0250b01a6a60d8f5cecd4"
  },
  {
    "url": "2.x/prologue/upgrade-guide.html",
    "revision": "1ffbef87753f26eb81f42f4b51d14d88"
  },
  {
    "url": "2.x/themes/create-admin-theme.html",
    "revision": "267e85c7df8481743a0abce68649e315"
  },
  {
    "url": "2.x/themes/create-theme.html",
    "revision": "1896c25af9b25d08f9fa19637e429b3a"
  },
  {
    "url": "2.x/themes/index.html",
    "revision": "dc540d4c899bb34cdf44c0ceaed6d5e4"
  },
  {
    "url": "2.x/themes/integrate-image-search-in-theme.html",
    "revision": "644781dc90a6f585e22ad220b2f63212"
  },
  {
    "url": "2.x/themes/notification.html",
    "revision": "e20f6c8eb112e9236bf6153b3d381579"
  },
  {
    "url": "404.html",
    "revision": "3204cb3abbc2fd188327c1d2db6bdc33"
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
    "url": "assets/js/103.c86443af.js",
    "revision": "ba106caf3447582819e0074f176af8f3"
  },
  {
    "url": "assets/js/104.510b6898.js",
    "revision": "8863d03b84d26965b47259de2bc8b00a"
  },
  {
    "url": "assets/js/105.8584d4df.js",
    "revision": "043b1355a6414acb32c4ee6fe6588496"
  },
  {
    "url": "assets/js/106.e9c288a0.js",
    "revision": "1844dc3d210266947840e9c87adb6692"
  },
  {
    "url": "assets/js/107.2766b0e4.js",
    "revision": "a804aa200221b0daa7b6f9ae6dc77891"
  },
  {
    "url": "assets/js/108.6aafb3d7.js",
    "revision": "65d6135155c419e5df07cb62ac9c9e37"
  },
  {
    "url": "assets/js/109.3fe8f0bc.js",
    "revision": "53d32d8bfb0d6e6647636012c1b684d6"
  },
  {
    "url": "assets/js/11.c33b8c6d.js",
    "revision": "0765ac0970b76b53c2346a2a4d5e2997"
  },
  {
    "url": "assets/js/110.a6159f9f.js",
    "revision": "6d04e37bb14d3edcbe119202f3d3255a"
  },
  {
    "url": "assets/js/111.16c98f67.js",
    "revision": "68eb05d72be212dae69a8b68898513c2"
  },
  {
    "url": "assets/js/112.def833e7.js",
    "revision": "491650715cfc52ed96dd4e2569ae7290"
  },
  {
    "url": "assets/js/113.055c0f34.js",
    "revision": "3eced9067d6c9c00566d2cbc143254d4"
  },
  {
    "url": "assets/js/114.a0b63035.js",
    "revision": "6116e4e1f9af16b0cfc4b84a12043903"
  },
  {
    "url": "assets/js/115.e5ecc078.js",
    "revision": "0075104e6a574a599d51fec766043616"
  },
  {
    "url": "assets/js/116.cc92d03c.js",
    "revision": "614886471226909435d81e61c301974f"
  },
  {
    "url": "assets/js/117.3b2e20dc.js",
    "revision": "0efcd439b011eee6a7fee38820e4ef43"
  },
  {
    "url": "assets/js/118.78d76382.js",
    "revision": "a6c953418632da56f3620cb10e5866bc"
  },
  {
    "url": "assets/js/119.171937b3.js",
    "revision": "b27b48b5bcc7e6483bb8a101ba6eff73"
  },
  {
    "url": "assets/js/12.78473208.js",
    "revision": "58bbc7a32092ed32d122f83faf4422b4"
  },
  {
    "url": "assets/js/120.e57223aa.js",
    "revision": "70f2a45ef31d775c400e923bd97b71f9"
  },
  {
    "url": "assets/js/121.dfb110cc.js",
    "revision": "aea03a435b438e960e44c59a128208bf"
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
    "url": "assets/js/125.1c32552a.js",
    "revision": "22b3e36c80206418c779775f37f85b08"
  },
  {
    "url": "assets/js/126.00756d01.js",
    "revision": "bf42e8900d76cd25d4b1a2b039590634"
  },
  {
    "url": "assets/js/127.c29e808c.js",
    "revision": "740b2352394a7be64124d36d3ffa7835"
  },
  {
    "url": "assets/js/128.a544aa2b.js",
    "revision": "9c17a9bbfc3ed520b8e2c64aa9621465"
  },
  {
    "url": "assets/js/129.d349f696.js",
    "revision": "272aa78bb4d17ba8b0beb71f7a15c11d"
  },
  {
    "url": "assets/js/13.d69255bc.js",
    "revision": "0da3cdb828d6769baff1ba5efad25ed7"
  },
  {
    "url": "assets/js/130.3dfa57da.js",
    "revision": "7015443ca8a7d0491174842577b4086c"
  },
  {
    "url": "assets/js/131.220603b7.js",
    "revision": "9bd819903c517c2641328820fff32ba0"
  },
  {
    "url": "assets/js/132.12c44a99.js",
    "revision": "6c7f4a5de1875ace7e472869d7bea0a2"
  },
  {
    "url": "assets/js/133.99da6a15.js",
    "revision": "44d23c34de381b3f25f3722251c22aff"
  },
  {
    "url": "assets/js/134.6c7411fd.js",
    "revision": "d25caa69041ebde95c1ab5dfa7678803"
  },
  {
    "url": "assets/js/135.822ca34a.js",
    "revision": "ea32c758419f3fc4073424cbd605e4eb"
  },
  {
    "url": "assets/js/136.477ffdc8.js",
    "revision": "9ab3dfbde407fa3fcc919442c2363d74"
  },
  {
    "url": "assets/js/137.76f957e1.js",
    "revision": "4d6b151b0ebc3888860a6687fe39788d"
  },
  {
    "url": "assets/js/138.b5ea8543.js",
    "revision": "1e44b10fed52d81212973ad608ebb93a"
  },
  {
    "url": "assets/js/139.93fc5682.js",
    "revision": "04e58e82a87f10c2cdeea26d08399810"
  },
  {
    "url": "assets/js/14.542676f4.js",
    "revision": "aca7a604f0bf6e3ce1c4d3e5cf8520c6"
  },
  {
    "url": "assets/js/140.7f6cbd18.js",
    "revision": "e21041d5071b31c718490ec0862a4915"
  },
  {
    "url": "assets/js/141.3e73d559.js",
    "revision": "c89a74c852c9b42a097a08768794ae8c"
  },
  {
    "url": "assets/js/142.e84d99ab.js",
    "revision": "7481773b8a636b2947a4af05c506095f"
  },
  {
    "url": "assets/js/143.579c011b.js",
    "revision": "b42863002f111e3b36d9cda2fe9a378e"
  },
  {
    "url": "assets/js/144.d0645ee3.js",
    "revision": "b7621c99dac292751f1fb7aba716f5da"
  },
  {
    "url": "assets/js/145.4a03e842.js",
    "revision": "bef1021789960a2563f10707a692452f"
  },
  {
    "url": "assets/js/146.6062f7f5.js",
    "revision": "d2db81cd64c40f6a7b818af8c0bfea1c"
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
    "url": "assets/js/149.7aa7a711.js",
    "revision": "e5247e5230f68cdf384a4efd7413ece3"
  },
  {
    "url": "assets/js/15.75b16833.js",
    "revision": "dbc21d4d76d271c879b577f4a56eb603"
  },
  {
    "url": "assets/js/150.691fa739.js",
    "revision": "b92c8d68c3588dd2c8d409810127d445"
  },
  {
    "url": "assets/js/151.a29802f8.js",
    "revision": "13471ec96a2bfdaf74b64441ce471d07"
  },
  {
    "url": "assets/js/152.c5794d1e.js",
    "revision": "6cb8e10b4d04f826c76de969e4a8052e"
  },
  {
    "url": "assets/js/153.8bc83551.js",
    "revision": "52a87534e907ef44cf63af74200c9320"
  },
  {
    "url": "assets/js/154.b71e34b7.js",
    "revision": "80308f07019e513406df5a27e5534e42"
  },
  {
    "url": "assets/js/155.7294003f.js",
    "revision": "f8c6033d886f1d81511e6728f1353348"
  },
  {
    "url": "assets/js/156.29b3b246.js",
    "revision": "9f7f84b23aeb38acdb17d7b46519a462"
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
    "url": "assets/js/16.522081ac.js",
    "revision": "7b63cb185d27ba9552de0bec37260bcb"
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
    "url": "assets/js/164.131b7b82.js",
    "revision": "32b8c0d85c5f88295555a4435d253256"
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
    "url": "assets/js/167.8c62d886.js",
    "revision": "0c99a5c41dd688f170af7b9c04a0eda7"
  },
  {
    "url": "assets/js/168.d49d7376.js",
    "revision": "c51f92b684a4bd532f34708968031754"
  },
  {
    "url": "assets/js/169.c565777a.js",
    "revision": "a6d09f18456111d6452e805bd83b0f98"
  },
  {
    "url": "assets/js/17.f38f881e.js",
    "revision": "807aa4101329b577e019f4aa1f9f15ab"
  },
  {
    "url": "assets/js/170.2b73faf6.js",
    "revision": "fe8b19ffd32de84bc30734274376fa9d"
  },
  {
    "url": "assets/js/171.cbe8a674.js",
    "revision": "18df66757b9fb09e24d445d72a4564cc"
  },
  {
    "url": "assets/js/172.e8d26e9c.js",
    "revision": "a513aa6d3797b2f05aedd1b2f150d24a"
  },
  {
    "url": "assets/js/173.c44be12e.js",
    "revision": "3bbb739760d43b778532d2ab97f3c354"
  },
  {
    "url": "assets/js/174.61397165.js",
    "revision": "1da765015be64794e051a1a73a9896eb"
  },
  {
    "url": "assets/js/175.e7cf9733.js",
    "revision": "dbc5e91a718f7f48c50b7af126b9ac9f"
  },
  {
    "url": "assets/js/176.d4ab8942.js",
    "revision": "1295063fab86bf4e6a81a1a1d28a8938"
  },
  {
    "url": "assets/js/177.27d21101.js",
    "revision": "e5d4c91ea7c7602d021f5fb7d7ef069f"
  },
  {
    "url": "assets/js/178.09239ce8.js",
    "revision": "d0a7164632edd5a23ed3fcd2fecdc874"
  },
  {
    "url": "assets/js/179.3521cf81.js",
    "revision": "98e9ab79b05a2d237465ce7939d91eb7"
  },
  {
    "url": "assets/js/18.017b7269.js",
    "revision": "bcb6b0fb799a2a3c16b0bb698b9bfca5"
  },
  {
    "url": "assets/js/180.3c98858f.js",
    "revision": "29c9114eae40c5d71f634ff0328dae51"
  },
  {
    "url": "assets/js/181.c2d4262c.js",
    "revision": "5104a854fe058183c438fbfd1862ec4c"
  },
  {
    "url": "assets/js/182.65abc13b.js",
    "revision": "3ae15ee611a85231068ffa7f06efde77"
  },
  {
    "url": "assets/js/183.e66c29f0.js",
    "revision": "420097d57611566f34e2e662269f6ea3"
  },
  {
    "url": "assets/js/184.fc5f849d.js",
    "revision": "63134049489f301d38fa6944c8a70598"
  },
  {
    "url": "assets/js/185.3625cda8.js",
    "revision": "1d61dfa2b7323bb29cc1fb044a645851"
  },
  {
    "url": "assets/js/186.5800caa6.js",
    "revision": "c12b27c4733e5950e6c396a032fc157e"
  },
  {
    "url": "assets/js/187.e05d5821.js",
    "revision": "94129e9ef12e09021bf3f562ee75700c"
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
    "url": "assets/js/27.b87e2e27.js",
    "revision": "f9ddb8e524f683ecce65e13f28e3416e"
  },
  {
    "url": "assets/js/28.17f79b11.js",
    "revision": "32febaf03ddea403c9fc60dbe5cbe5ba"
  },
  {
    "url": "assets/js/29.7ee78a56.js",
    "revision": "21b810e4c680516b9c0ed836a5099996"
  },
  {
    "url": "assets/js/3.67e2d0f8.js",
    "revision": "072a0d2f37c5cafad6e4f064e4c1c5f4"
  },
  {
    "url": "assets/js/30.7d951b75.js",
    "revision": "27b6d395e92912df3269c8d7c70daa0e"
  },
  {
    "url": "assets/js/31.d3ec3ed8.js",
    "revision": "fe1a6e0cb4ed7855e03cc2e98c1eb7fa"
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
    "url": "assets/js/34.9b3ac84c.js",
    "revision": "b1e256220aca857cc20e0e1dede756db"
  },
  {
    "url": "assets/js/35.c086fa8c.js",
    "revision": "cdfd62eaa1ca79a579de27a834e206b6"
  },
  {
    "url": "assets/js/36.351c4900.js",
    "revision": "5f0ece2611b704bd2e02a6fb2bad113d"
  },
  {
    "url": "assets/js/37.06055d44.js",
    "revision": "480f1c19e5683271f079391c35e31251"
  },
  {
    "url": "assets/js/38.9e54fcf2.js",
    "revision": "0b0267782964ab5bedce65250d2bf5a5"
  },
  {
    "url": "assets/js/39.cb589aa8.js",
    "revision": "84d4e6ffa0bcb5cb31701e6216b49ae4"
  },
  {
    "url": "assets/js/4.adbd0fb5.js",
    "revision": "0a1623ab28030803e8a6de16776c3192"
  },
  {
    "url": "assets/js/40.86ce1428.js",
    "revision": "b15ec4d54be6974ce25097f325120bae"
  },
  {
    "url": "assets/js/41.daf4d33b.js",
    "revision": "0cadcaa334b2e7cbe69f4f1b816826cd"
  },
  {
    "url": "assets/js/42.4e56fc68.js",
    "revision": "c3a85fad372c5e6e81f09b8110c17dcd"
  },
  {
    "url": "assets/js/43.50a6353a.js",
    "revision": "8da4fdc8340cde9282cea4793a875473"
  },
  {
    "url": "assets/js/44.f37029db.js",
    "revision": "69977d590024c0d7c53ec51b21c0cc30"
  },
  {
    "url": "assets/js/45.fe4f4dbb.js",
    "revision": "8ce90ec8af03efb19617c6c449eee153"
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
    "url": "assets/js/55.2a0f92ca.js",
    "revision": "11f2bf22979d4238ab1e0bd47de901a5"
  },
  {
    "url": "assets/js/56.fcbf14b6.js",
    "revision": "a67531e626fd6e050058e15185c03e0b"
  },
  {
    "url": "assets/js/57.5e82402d.js",
    "revision": "c56316c3bb06b172d23c2edc4c9746c7"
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
    "url": "assets/js/67.6309a3ff.js",
    "revision": "34f11dc9865eec731d4da402695c0294"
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
    "url": "assets/js/7.a8bef65a.js",
    "revision": "b491197053fc08b9f28bb00576669997"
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
    "url": "assets/js/85.869a04e8.js",
    "revision": "c0e2abfba411e3c30c652a38d61c1ae8"
  },
  {
    "url": "assets/js/86.490ce686.js",
    "revision": "3f4c601b6fa128e8ff09c84aa28d4415"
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
    "url": "assets/js/89.cc169b69.js",
    "revision": "b9988f97e9b286e037a7888d37aa62d5"
  },
  {
    "url": "assets/js/9.df19c560.js",
    "revision": "ba8d1f14e2da71e11efd7479fb865a1c"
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
    "url": "assets/js/97.52079f1d.js",
    "revision": "18cb8217fc52a6b382ed81f7301c6e72"
  },
  {
    "url": "assets/js/98.f5047f58.js",
    "revision": "959ab170f5935861fa5cfec22e615ad1"
  },
  {
    "url": "assets/js/99.4d46ddd8.js",
    "revision": "e9a3d86dced7d2a897fd6c077c1bc193"
  },
  {
    "url": "assets/js/app.28867bb1.js",
    "revision": "63c7ae30a879395731ee205ede7c2e76"
  },
  {
    "url": "index.html",
    "revision": "76b15d648d037b65bdc4ad7820b4e385"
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
