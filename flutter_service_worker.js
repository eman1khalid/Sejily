'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "9ccb8a05d08be23e67b34458880c105f",
".git/config": "a55dcd464bdc77decc4d2be5cc319de5",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "5ab7a4355e4c959b0c5c008f202f51ec",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "6e8059a995dde4c663c506841f173cb6",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "5d9c8ceabfcff7d467184ca065f2385d",
".git/logs/refs/heads/gh-pages": "5d9c8ceabfcff7d467184ca065f2385d",
".git/logs/refs/remotes/origin/gh-pages": "6da3c34aa66fcd7b63b967c794e37e45",
".git/objects/03/1a6ac6769abc21dd9272a1014d07b05fbb356a": "c86afede1ea11b308a2b30d1620de564",
".git/objects/05/3847c1a575b2acc0b0eb0faf992ff44753241b": "5b0905ef6b9b0fcb1b64b822c1f0030a",
".git/objects/05/b07eee8f3636c361637b466566f276af1ec760": "3fbc52d1badedc9e9703477cf3330333",
".git/objects/08/32d0db2def1613c1c45aa4fe9156a1c6b7d589": "e05df183e5eeaddf39672a2516f9c41d",
".git/objects/0a/f954c8d101523ec281726adcad933b48a3bb0b": "58a24b58e2efcdc984da743cd43cb5de",
".git/objects/0d/03e00ec6d2dada5ba8cf6832cb7252025c2322": "9f341fe9ff250858232ccc0ad4a1a008",
".git/objects/0d/cb9b0e8a16ff34ef439e9297187471d05ffa1f": "0687cf9da7a76ad3d8fd131dc855ae3c",
".git/objects/0e/4edb61f725217c9e83f46a69207ea2e347959e": "84513d2042c71d2a16a3565c915e42e8",
".git/objects/13/f2e06b3f42697e61c23b56cbf01d3779dedbb0": "7f8ba6e7a966c9ce2a22f59cbc510263",
".git/objects/14/675502562d2abcf1f7ab6831f671cea663a58e": "f9d95fec2a73476601bab5c5a11aa982",
".git/objects/15/83609792ad24fe669d5e805593cf74d7fecafc": "429af5d4e430662499bb3cc2aa889e4b",
".git/objects/1a/d5264f8a2c3984ea60bdac0f42484b58d1bd0f": "b132f4d181e158628a04a61240265a18",
".git/objects/1f/45b5bcaac804825befd9117111e700e8fcb782": "7a9d811fd6ce7c7455466153561fb479",
".git/objects/27/3ddf70b038b06fe4e024f9659b0dab9e4a69c9": "5284088c5c1b5e40286dc7207f1926a8",
".git/objects/2a/efabac757ff6de2a9fc1881128faa347dde12a": "406a6a8240407e9d4cf02e83c30a7726",
".git/objects/2b/0337c98e06f52e084c87c589e35bbb82ce785d": "f0a0f353d3410817abd3b8a2ffe5f2ea",
".git/objects/2d/36d3835a0f9a984d588794a88bb7706fab0381": "f53d1b5d8d84c2b5fbc98c87d2f9a40e",
".git/objects/2e/14d7f70f4403ef89b6443c0c2d2492e463db0b": "41ea8e689730dfb95992f4217b817358",
".git/objects/32/aa3cae58a7432051fc105cc91fca4d95d1d011": "4f8558ca16d04c4f28116d3292ae263d",
".git/objects/33/e15453b7c72d386d2cb8a673967e71ca46be47": "bc60141f7fb9cfa5e991440d933aa152",
".git/objects/3a/7525f2996a1138fe67d2a0904bf5d214bfd22c": "ab6f2f6356cba61e57d5c10c2e18739d",
".git/objects/3b/ba522f289f92b80cfaaa4b1f201013f2f6e19c": "160f553f4a3eb9bb3773f9950a6bf3cd",
".git/objects/3f/723cd6103311d0356f2cb6c2901b7a0ebfcad8": "b9fe9e4da72531c0055936145836d4b4",
".git/objects/40/0d5b186c9951e294699e64671b9dde52c6f6a0": "f6bd3c7f9b239e8898bace6f9a7446b9",
".git/objects/44/903755271395f00c366098e728b1ca72479ae8": "4ee4550a892ed7cf7f35ebd34c99a04a",
".git/objects/44/a8b8e41b111fcf913a963e318b98e7f6976886": "5014fdb68f6b941b7c134a717a3a2bc6",
".git/objects/45/55b0a0eb94fe91142cdb37ecd0717c98f23cba": "5c8562de7369c1a3c6dac34a8259de95",
".git/objects/46/b87e9699566a780bc39ae8d377a0abe6fa3e89": "3d61143d69185a2d1f92a1d59276641c",
".git/objects/4a/083619dc250874f2e21186ecdbe8a0b00fb9d5": "2ff83ce47324f3787235de17d504dec4",
".git/objects/4a/cfd01f6df5eeaab428c3df937549747b27e729": "18d18a0718de855e0f85c829e2f59636",
".git/objects/52/511da3768222ad30b3ce5638d96b10eaaad7f4": "fb756f0dbb306c1fac24d01bf3c62d91",
".git/objects/53/6e5f4f28ba6a3816b27ff7e2618d056dd4139c": "c1b7abd787187f087f49410385d96a3e",
".git/objects/5a/454e1a0844f232cda8902293fe287812a254dd": "d9fc2ead755843fb7bf352bfc42e1eda",
".git/objects/5a/58308b49f57e25d8558c01add54977d08ac12b": "4090523b332d679892eb0949c091acfd",
".git/objects/60/61bef7a2c89ba14911aa4acfd451a1f34786ce": "f32912fdcb314a7c40f3ca0099c1e43f",
".git/objects/61/fb8b87eea3e6a3ed1c360341d3b580a2dab58d": "7aa444c258c5c3266a4a67659ba001e5",
".git/objects/62/2b7b19d101ca14073be87b92a5d9c5c6c1b0a8": "d3efb6b4c1f78b9abf9507aae9842583",
".git/objects/62/81d9a43a4569e5b6d24e895f400aa898672d84": "d220ef6f5a021c49d0e3039b7494ad32",
".git/objects/64/5ec95ba8b11716bec25123424b256fb9c71c2e": "a69d530332bc413e552a216f9639bb1f",
".git/objects/66/718a301c82626518900ccf25bbf4cfe59e62bf": "23585c9494ab0f767b4a737ddf68344d",
".git/objects/67/370aff91612cd9fbcdaa3687c41ae9930550a8": "f85c9cb8e75ed660ce2692d94dcc30f0",
".git/objects/67/6ba80ef33c3de83526f35185a4a1cd1fc6f428": "0b00aeb5478facbb89e0541d92c8478a",
".git/objects/6b/e909fbf40b23748412f0ea89bf0fae827ed976": "5f118419157d9534688915220cc803f7",
".git/objects/6c/13767c6a98c7bb022c7763c6bc1d1f1fc3fb7c": "97dddde057d5ec6bc0891db772f1f1c8",
".git/objects/6f/0f23a36542723711937c17dac60601500b282a": "e94b2fada2c9405c7b4c15066d30f0b4",
".git/objects/6f/e145db2c665718dd0737cc38f4fec43ef5e662": "681c3eb27cbbdb363bd15afb481680b1",
".git/objects/70/5ca666739af21e4223ef8fa5e5bc98089f33da": "29c2777fff6cb121cb0002d648b21caa",
".git/objects/75/26d9f2b5650d90d017f303138ca4c5b6d67707": "8a1226572393f85dcb48e69eaa3cec21",
".git/objects/7b/49c7439c0d6eb30449b6b8a5539b5620dc4912": "26ff9ad9b6fdd32b2ad482aa654f77d5",
".git/objects/7b/7befa24210108c034389a0fe0cbafa69ae6e0b": "6668fd02682ee2fb03e8f5babce5f6f4",
".git/objects/7c/09d499f23e8c9cfadbd067e09e62b423cd8b4a": "4f5d6ea007527788d254cd3ceeb9b8a8",
".git/objects/82/b08579e279ad535853d3ffbb56c89c7e25d88a": "bddb308f0f0be4dd8bbaf33d55ec8d3f",
".git/objects/84/0516208d35dcb4298847ab835e2ef84ada92fa": "36a4a870d8d9c1c623d8e1be329049da",
".git/objects/85/6a39233232244ba2497a38bdd13b2f0db12c82": "eef4643a9711cce94f555ae60fecd388",
".git/objects/87/06a508f7669e0fc1a45a33c88c3ade4a190811": "cb63ea13a974a3d05d26b79d5b2573f4",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8f/c3ff5b20c905327d0344d62e093697c1b373ab": "9752149aea6a61516a95fb6f0ccc192e",
".git/objects/8f/cb61afcb56d6a1bd2c95440a8b5b2978bc06cd": "f839bf6e0220c24278f65b4b61c88e7a",
".git/objects/90/8fd8eeb3eeaa23b53a07ef780b71d8d2f17f75": "697b8008180e1704390b77f29b073ccb",
".git/objects/90/bcfcf0a77ab618a826db0fd8b0942963b653af": "fc109675cdf1233dd6599a4c3c0a7a69",
".git/objects/91/734c7e4d13a77dfefd687117c375382a10901b": "5bd5a7c6bf69bb9e714808076d284319",
".git/objects/93/18db3751844b447dad131941fe108ee3d82b22": "4ab11f0d995d189093972ef4e532ab4d",
".git/objects/95/17d27b37cf50c5827af2b3754e33667a0cd6a7": "fd3dde061f049647e690fa3aca558d12",
".git/objects/98/57c9b3b0448c92818efc5fda0f206b21914168": "ecbde07c564dabbec0f249821051b8af",
".git/objects/98/ed033c32a0693f1c9545605a407bea30c876bf": "ae39c16a618c59da15f934e2a996cf80",
".git/objects/9c/457bb0c3378fdbd9802118bdd4fa76337db891": "3e3b110eb904521b1aabfac05ca4e8c6",
".git/objects/9d/c3ff20ed96d7e179149883bb2998c806c0e0a4": "8ee61a8043e076b1bdb7cfc480269b98",
".git/objects/9e/0d652293129378d1418b929e499364f0673b74": "5e4e6d0783e629b8f8616defd9e8c37d",
".git/objects/9f/9e613b2d731f56099c03dc04a3d6749b9c7685": "ad12b4137f93079a7325e9517dfe562d",
".git/objects/a2/e2c403e982030c22b36d7cbbca9e3fb43660ca": "9e845f87b3328267e0dae1e584f26e83",
".git/objects/a4/f634bb2df89893f8ace590a923b032a506d58d": "1d1346af657248fc18d3e78ced7d74af",
".git/objects/ac/98c4f025e0102956c81cf9197e746f09e4a611": "8374ff3e081fa72e323c69aa542c7f1e",
".git/objects/ae/19120919e20b47a18ed67b89c9b94133f5ac7f": "f67a3452cbc835e9cdf5173bcaf4277a",
".git/objects/b0/b6386a968a3c3f8f580e87b58f9481b7958f11": "3c8a0c521da7f36f29682095a4551d49",
".git/objects/b1/5ad935a6a00c2433c7fadad53602c1d0324365": "8f96f41fe1f2721c9e97d75caa004410",
".git/objects/b2/10ea7cb37b483caa1b7ba978d9732f94025e69": "f31ef0d44457b7e7a7e4e689e6de6706",
".git/objects/b7/2e8196567a18f01fbd7e14f985cf159fb7bd9d": "89e91374bb2089887eac5992f4426162",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/ba/5317db6066f0f7cfe94eec93dc654820ce848c": "9b7629bf1180798cf66df4142eb19a4e",
".git/objects/bd/4e63979717e1dc765aa8d9ae8f305a7254c09f": "68b4af9e397139b9f44113c1a7f75d3d",
".git/objects/c2/433abbf99abf07dbd56d38e2f44f988d7dc3c7": "c661f05fa749482ae346860ceb1121b3",
".git/objects/c5/3ae099331b4c1ca05cde520fbcf1c1bdcd959a": "a062bc301f56a6cb566ac3b91cba6d14",
".git/objects/c6/51ff0e8590065f697663961c255324ffdc87d5": "f20db1737791e666ecd543f50d6d1504",
".git/objects/c6/ccf93e54505a5375da423d5e33b2937cb6f7b8": "77d1b3a51d571fbf826fe2f0340fdd39",
".git/objects/c8/4facbfd3f820931a948c5997c583cfe9444bef": "fa19d76f8241943108643993db8abf75",
".git/objects/c9/f45e7d9be457f20a4e5f2abc5475bc69698aff": "d0f4247c5cc6a6768f1a2d8093c8c78d",
".git/objects/ca/8482c88c44dcfdf9ead9d3726df9574ac9775c": "81cbf504c8b90bc81a07b514349a4ac5",
".git/objects/ca/9334d98f090636e8b914b64cf5f2c818d0875e": "ce1d5e55310d4b5189e3c236d71876ea",
".git/objects/cd/71850b9f0908b70d843575e5c2aa1f9050a294": "f9caca2b33ec331dce8e51b64a99dece",
".git/objects/d0/23371979cf1e985205df19078051c10de0a82d": "700b71074bad7afee32068791dec7442",
".git/objects/d0/89a21ac7ed99435a562c906676513d103f3094": "bf8fdd2774b31c910bd776e141df978e",
".git/objects/d2/762015ba5f853194f5db93d795f1823f382cc4": "2c376101e051db88b91d5ed3c4f124dc",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d4/bf2e90a85781cdc272d3a12a85ec0b4c3e97bd": "4ade77aaf3c00f64834821b9bcbb188a",
".git/objects/d5/9e8369449d890c759135560073185491bb77bc": "fbf658c825b62414f93cc14ae0ecac6e",
".git/objects/d5/bb50b3c3bc534b51ba035a5e8495ba7af5025b": "81d30e6f235d2cd1960b1a0d917b3043",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/4a1842d1ecf3b53496a01cdf19897990a9b4b9": "cd5cdcbe889ce5400f0e29376eb9bc24",
".git/objects/d8/bf5ce3ede40106820b736a59d34e3a35404a31": "6e3c9f64b2b1941069b5485d21a2219f",
".git/objects/d9/9aaa50b9895332d01b13ab9c51607914ad147a": "7463591b21ba816a382eab2b9e82547d",
".git/objects/d9/eef6b38680e5a132f6a748a86ab444be60f977": "98c9f19f0757e6eba6954c9617223e98",
".git/objects/da/fd65422747502c19b5c74b4230282644d2169c": "d8a62caf99a372ff6c7692e143787ce3",
".git/objects/dc/7acdac66938499891da95a29bf1c7e2b98a240": "7b37677314a5611bd521abf2117b2e91",
".git/objects/e2/f4cf4c5699ba6dcfae31e2c12475d21db804ea": "6f398feded6b6a44fc11492c018eac58",
".git/objects/e5/6049c4f39ec2efd49d29fae12a7f54151cf963": "9896bce8c007266f3ab97253e59eeeef",
".git/objects/e5/7a9324c97df42a20596f1914a1570e3632cb75": "af3768931aa08900b237f86c959344c0",
".git/objects/ea/1e0139f992b40e29a9f0a45ba1b42048411812": "c0c531983af3ac703cae38c668057b6d",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/5536478f0524f452fb6fe26128e98d2451340f": "f010b97dccb34cec95877c540912acf4",
".git/objects/ed/a161d4cd82a258d2233b0f992a7eeebc316c87": "89bcc6f7de60e131a1409c95ba6eb87c",
".git/objects/ef/b6621082e636acf18acc260251dec789143ed7": "226aa904d16fa71570495a8ff417b40c",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f2/9d2c27370ce79302b27cce2fb6cb6788af9877": "6f0b0f3ccf729acd13090260b793e202",
".git/objects/f3/d5feb4208baa4b3f72daec68547a3debc618f5": "586ad9113ed0d1f4d4687576840b4a26",
".git/objects/f3/ef37fbe083a54e5935e373555c916518b56197": "9c5cd6a6b9aecf99debed4f5e14f0998",
".git/objects/f4/bbef1f6c19bcca8af8909a3e87fab57085a6e6": "ad3dafe315581a286e7e9b4b38c3859e",
".git/objects/f6/44741d2b7b4d7a18215ec85f6a5ac1ddf22573": "54d61c7365cfe692037fb657ceccca4f",
".git/objects/f6/9f892a9578db014d1f9b64ad479db7c9080c1c": "024bd4bb6792d46df37b579dfe0efde3",
".git/objects/f8/17ed9448ce7b3dcdb15cff5bdf0db7f1e2747d": "d641b46ea10b51bf36704b7c62490d28",
".git/objects/f8/b3c0a07553f1f27a6b2cca8d9fd4b242e1e8db": "375b275464d24797c8213e7ee42bf61c",
".git/objects/fa/4f890c0b5e8e568582688a3b377a59037f5f07": "666a6979c5d0fde3a0e6796ce2b27383",
".git/objects/fc/da5332c9f921db8cfdbc5e898210662d7dcd07": "b926a493052f6e2953f42b3f39dbaf85",
".git/objects/fd/9bb84f7f2d6f7485198d2ec743e0876a185e53": "404484c644437548f1f0d4cf287e8a5c",
".git/objects/fe/2226a18818975232b1cd60f1e68d202a3bb4c6": "ad2a50c4b55298817c7ed85c6e7e66d1",
".git/refs/heads/gh-pages": "63e3299053ccca888eaaf81a5e6b22d2",
".git/refs/remotes/origin/gh-pages": "63e3299053ccca888eaaf81a5e6b22d2",
"assets/AssetManifest.bin": "e9bd5ecd7525562e015060e5e88784ba",
"assets/AssetManifest.bin.json": "73b84515372fb5cc3ec42fda192d4fb8",
"assets/AssetManifest.json": "a9ffe1e9ad994e1b2e6537b79a7def84",
"assets/assets/fonts/Vazirmatn-Black.ttf": "3b7f59df1ae573e0c8282ff8a9d96c0e",
"assets/assets/fonts/Vazirmatn-Bold.ttf": "3b473f8b485ac4832f58cbc616e504da",
"assets/assets/fonts/Vazirmatn-ExtraBold.ttf": "511c894ccd6573e3b00246dad9fb09ae",
"assets/assets/fonts/Vazirmatn-ExtraLight.ttf": "bf59ec7e26ecee44bacde906b6504998",
"assets/assets/fonts/Vazirmatn-Light.ttf": "7e678a35fa5e979f4408551921952b4c",
"assets/assets/fonts/Vazirmatn-Medium.ttf": "a9e5448a1bad625abb12731328158e31",
"assets/assets/fonts/Vazirmatn-Regular.ttf": "de3af78a57898bf4295e1345d7e135ac",
"assets/assets/fonts/Vazirmatn-SemiBold.ttf": "bbb80bbad2071d4e3a3783aac00621a5",
"assets/assets/fonts/Vazirmatn-Thin.ttf": "3bcfb498ab4b085a687afcdb997d9c0c",
"assets/assets/images/checkmark-circle-sparkle-24-regular.png": "42829ccfdcdc3148f3f1945cc5c1b2c5",
"assets/assets/images/icons/accesspermissions/accesspermissions_icon.svg": "4ebcab26e67a401b7e97f501c98a42d5",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/bx_error-circle.svg": "584ec1b9fdf6b98714c1265e64b5a419",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/famicons_radio-button-off-sharp.svg": "14a5f423a3c280e012ba50f9100d2945",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/famicons_radio-button-on.svg": "ae2d4d8182f7ba6fb37318741bdafecd",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/Frame%25201.svg": "c3007547968a0a49247e4686564603b8",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/Frame%25202.svg": "30763f683501003cde85cd6d8f3179f8",
"assets/assets/images/icons/accesspermissions/pageaccessrequestdetails/Frame%25203.svg": "e37a159ac9608c7423e3293f1c8b3a70",
"assets/assets/images/icons/auth/akar-icons_radio-fill.svg": "d452076b0af75951a1dec87e8e7cb19c",
"assets/assets/images/icons/auth/akar-icons_search.svg": "db33933cadd5a7cd0e19768b58e4a413",
"assets/assets/images/icons/auth/ant-design_caret-up-filled.svg": "273759dddae0712c472dd2cb65b5a9fe",
"assets/assets/images/icons/auth/basil_user-plus-outline.svg": "bd0b689ab47b03f1137920218c48422e",
"assets/assets/images/icons/auth/bi_eye.svg": "b99b326d8f22b9a8b34f4f6014d6f4fa",
"assets/assets/images/icons/auth/calender.svg": "16bbb3de7df0734423b47dc46bb939b0",
"assets/assets/images/icons/auth/carbon_phone-incoming.svg": "2550ab0ea585ef89f33566aadd224470",
"assets/assets/images/icons/auth/checkmark-circle-sparkle-24-regular.svg": "1b1c2c754b4f3007a1917f1edd62b1b2",
"assets/assets/images/icons/auth/Circule.svg": "2114ef6272dfd8f57bc379607e344c03",
"assets/assets/images/icons/auth/clarity_error-standard-solid.svg": "9bd8e0bbcbf0f37635de7afcf5b3583d",
"assets/assets/images/icons/auth/close_eye-slash.svg": "66fb0445aa3aaf543c685a759881167d",
"assets/assets/images/icons/auth/codicon_sign-in.svg": "fc642a399607a340c6925b7d9ba4b221",
"assets/assets/images/icons/auth/delete.svg": "e8f117f2b60dbbe43aa42346b12f5884",
"assets/assets/images/icons/auth/dropdown.svg": "7b32d8e602d9d5d36eb81a261ca88434",
"assets/assets/images/icons/auth/error-circle.svg": "caf1e819eb9a778e2e4af563f42bdd35",
"assets/assets/images/icons/auth/eva_arrow-back-outline.svg": "2e6f979669de3063c87fcc88264fab90",
"assets/assets/images/icons/auth/isloading.svg": "3cad59e11a53c4525ae8ea6f565cfb6d",
"assets/assets/images/icons/auth/isselect.svg": "1a68257b7527b0951358840b35f05d29",
"assets/assets/images/icons/auth/mdi_check-circle.svg": "f2127545457834cebf8619d7920a0caa",
"assets/assets/images/icons/auth/noselect.svg": "e35d35351b02fbd0a1ba9d0b55897d4a",
"assets/assets/images/icons/auth/true.svg": "08e636e745138b67c3563ede21a59682",
"assets/assets/images/icons/auth/truegreen.svg": "0b75e62fba957e02a9f0781d110178a0",
"assets/assets/images/icons/homescreen/akar-icons_chevron-down.svg": "fe3a40da832b095c228a7f1e9a2e61d7",
"assets/assets/images/icons/homescreen/clarity_notification-line.svg": "d6578f1610dfbbaeeb30840c4d72c54b",
"assets/assets/images/icons/homescreen/clarity_notification-outline-badged.svg": "3625ae8b908e2cc3f4c29cfeaa1bf95e",
"assets/assets/images/icons/homescreen/eva_arrow-back-outline.svg": "7baf8e51aeb467e43abb55a8e278155b",
"assets/assets/images/icons/homescreen/Frame%25201.svg": "3a253d36bb7f7e1cc290aec8dc597c8a",
"assets/assets/images/icons/homescreen/Sejilly%2520Logo%2520-%2520Light%25201.svg": "a013dcaf56531fc5e9b5132a1476ceea",
"assets/assets/images/icons/medical_checkups/hugeicons_filter-vertical.svg": "981ea7b93361d86568615216e0cba087",
"assets/assets/images/icons/navigationbar/basil_lock-time-outline.svg": "e8c2518625cf2e68d120d2a35d52ef59",
"assets/assets/images/icons/navigationbar/basil_lock-time-solid.svg": "9b41dcbaccab49797f9979cf1896fdf1",
"assets/assets/images/icons/navigationbar/clarity_flask-line.svg": "89958fee6297bb07b5a953c207aa827f",
"assets/assets/images/icons/navigationbar/clarity_flask-solid.svg": "6d69816ac6187d6fa17bd5f0f2e8569a",
"assets/assets/images/icons/navigationbar/ep_user.svg": "791d7dbf1d911357c21b99f41444e668",
"assets/assets/images/icons/navigationbar/fluent_home-32-filled.svg": "f210769a6cf8be10c91690ebae757cdf",
"assets/assets/images/icons/navigationbar/fluent_home-32-regular.svg": "e295046378d7ec57522bf55726a70026",
"assets/assets/images/icons/notifications/notificationcard/access.svg": "541fdab11383b8014a9747b13a0c71bf",
"assets/assets/images/icons/notifications/notificationcard/Ellipse%25201.svg": "d0624b7d47b4a4c1af9f6938f7bc0c13",
"assets/assets/images/icons/notifications/notificationcard/hugeicons_system_update.svg": "6e30aba597876db43ae9935a8b8255c8",
"assets/assets/images/icons/notifications/notificationcard/light.svg": "7de3c17b8a90fb2e941d11df674888ab",
"assets/assets/images/icons/notifications/notificationcard/report.svg": "631656733d78321242cdc41b6d686ce6",
"assets/assets/images/icons/notifications/streamline-plump-color_notification-alarm-snooze.svg": "37ef88cef8864aabedfc4c6180ccd2ea",
"assets/assets/images/onboarding_screen/Onboarding_Screen_1.png": "abbfb510c73545daad4b70d41d706f99",
"assets/assets/images/onboarding_screen/Onboarding_Screen_2.png": "e48f9557ad01b392be7716ab47813eb9",
"assets/assets/images/onboarding_screen/Onboarding_Screen_3.png": "f7b4c2e861490055592c6c1da9fa2a93",
"assets/assets/images/sejilly_logo.png": "9e02f86599745692637ed9e32b34ed41",
"assets/assets/images/Sejilly_Logo.svg": "483ac7e1260782acf74f215ba571cda5",
"assets/assets/images/transparent.png": "89cad5580b5f0cfb9548d1cee8612b7c",
"assets/assets/json/icd11.json": "e861bd7392a2880a4238dc24c8e2c6f2",
"assets/FontManifest.json": "945fd8e587664951c4243cafb1d61a53",
"assets/fonts/MaterialIcons-Regular.otf": "0db35ae7a415370b89e807027510caf0",
"assets/NOTICES": "fe5f529d596e75ca8ef4900a90f37df5",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "e986ebe42ef785b27164c36a9abc7818",
"assets/packages/flutter_lucide/lib/fonts/lucide.ttf": "74ef05efb5e80e61ec40b72903d29acb",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "66177750aff65a66cb07bb44b8c6422b",
"canvaskit/canvaskit.js.symbols": "48c83a2ce573d9692e8d970e288d75f7",
"canvaskit/canvaskit.wasm": "1f237a213d7370cf95f443d896176460",
"canvaskit/chromium/canvaskit.js": "671c6b4f8fcc199dcc551c7bb125f239",
"canvaskit/chromium/canvaskit.js.symbols": "a012ed99ccba193cf96bb2643003f6fc",
"canvaskit/chromium/canvaskit.wasm": "b1ac05b29c127d86df4bcfbf50dd902a",
"canvaskit/skwasm.js": "694fda5704053957c2594de355805228",
"canvaskit/skwasm.js.symbols": "262f4827a1317abb59d71d6c587a93e2",
"canvaskit/skwasm.wasm": "9f0c0c02b82a910d12ce0543ec130e60",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "f393d3c16b631f36852323de8e583132",
"flutter_bootstrap.js": "4da2ffdad5dc0cef72659eb0b1b42d8f",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "cc9e629fe1d7b833ebebe5bf6c3b20f5",
"/": "cc9e629fe1d7b833ebebe5bf6c3b20f5",
"main.dart.js": "1cc724321fe05457df6d4868eb228800",
"manifest.json": "6818dc0048f086a6849c17ab04b5b189",
"version.json": "9ed43ffa08b5c3b81f0154dc4943c58e"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
