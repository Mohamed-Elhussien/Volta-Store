# Image checklist

Every photo is a remote Unsplash image chosen by photo ID **from memory**. None were opened and visually verified, so check each one in the browser.

**Confidence** is only how sure the ID choice was: High = well-known photo of that item type, Medium = probably right, Low = likely wrong or generic.

**How to fix a wrong photo:** open the product in `src/data/products.json`, replace `image` (and `imageAlt` if the photo shows something different), or put a local file in `public/images/products/` and use `/images/products/<file>`. Unsplash photos are free to use; crediting the photographer is appreciated.

| ID | Product name | Expected photo (`imageAlt`) | Confidence | Photo ID | Checked? |
|---|---|---|---|---|---|
| 1 | Volta Forge 16 Gaming Laptop | Gaming laptop | Medium | `1603302576837-37561b2e2302` | [ ] |
| 2 | Volta Studio 15 Performance Laptop | Laptop on a desk | Medium | `1593642632823-8f785ba67e45` | [ ] |
| 3 | Volta Ultra 13 Ultrabook | Slim ultrabook laptop | High | `1496181133206-80ce9b88a853` | [ ] |
| 4 | Volta Air 14 Laptop | Slim laptop on a desk | High | `1517336714731-489689fd1ca8` | [ ] |
| 5 | Volta Vision 27 QHD Gaming Monitor | Computer monitor on a desk | High | `1527443224154-c4a3942d3acf` | [ ] |
| 6 | Volta Vision 32 4K Monitor | 4K desktop monitor | Medium | `1547082299-de196ea013d6` | [ ] |
| 7 | Volta Curve 32 Gaming Monitor | Curved gaming monitor | Medium | `1593640408182-31c70c8268f5` | [ ] |
| 8 | Volta Click 75 Mechanical Keyboard | Mechanical keyboard | High | `1587829741301-dc798b83add3` | [ ] |
| 9 | Volta Glow RGB Gaming Keyboard | Backlit gaming keyboard | Medium | `1511467687858-23d96c32e4ae` | [ ] |
| 10 | Volta Glide Wireless Mouse | Wireless computer mouse | High | `1527864550417-7fd91fc51a46` | [ ] |
| 11 | Volta Strike Gaming Mouse | Gaming mouse | Low | `1615663245857-ac93bb7c39e7` | [ ] |
| 12 | Volta Hush Wireless Headphones | Over-ear wireless headphones | High | `1505740420928-5e560c06d30e` | [ ] |
| 13 | Volta Hush Pro Over-Ear Headphones | Over-ear headphones | High | `1583394838336-acd977736f90` | [ ] |
| 14 | Volta Boom Portable Speaker | Portable Bluetooth speaker | Medium | `1608043152269-423dbba4e7e1` | [ ] |
| 15 | Volta Home Smart Speaker | Smart speaker | Low | `1558089687-f282ffcbc126` | [ ] |
| 16 | Volta Pulse Smartwatch | Smartwatch | High | `1546868871-7041f2a55e12` | [ ] |
| 17 | Volta Wash 8 kg Front-Load Washer | Front-load washing machine | Medium | `1574269909862-7e1d70bb8078` | [ ] |
| 18 | Volta Crisp XXL Air Fryer | Kitchen appliance | Low | `1556911220-bff31c812dba` | [ ] |
| 19 | Volta Brew Espresso Machine | Espresso machine | Medium | `1517668808822-9ebb02f2a0e6` | [ ] |

Preview a photo by opening `https://images.unsplash.com/photo-<Photo ID>?auto=format&fit=crop&w=800&q=80` in a browser.