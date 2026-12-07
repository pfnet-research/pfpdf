# Changelog

Notable changes to pfpdf are documented in this file. Versions follow Semantic
Versioning; breaking changes before 1.0 are called out explicitly.

## [0.8.1](https://github.com/pfnet-research/pfpdf/compare/v0.8.0...v0.8.1) (2026-12-07)


### Bug Fixes

* **deps:** PDF生成で使う依存関係を修正版に更新 ([#66](https://github.com/pfnet-research/pfpdf/issues/66)) ([fe0d2d4](https://github.com/pfnet-research/pfpdf/commit/fe0d2d4193d00441c7aacf857301aabaae192e9b))
* **pdf:** update i18next and backport the Viewer translation merge fix ([#63](https://github.com/pfnet-research/pfpdf/issues/63)) ([a250a84](https://github.com/pfnet-research/pfpdf/commit/a250a84b45eb1e71115d02627f4488dc87a03c9d))

## [0.8.0](https://github.com/pfnet-research/pfpdf/compare/v0.7.0...v0.8.0) (2026-11-27)


### Features

* **template:** share Git locators and body text sizing ([#61](https://github.com/pfnet-research/pfpdf/issues/61)) ([0db3197](https://github.com/pfnet-research/pfpdf/commit/0db3197d846396890ba6941c0a6e9325539b9132))

## [0.7.0](https://github.com/pfnet-research/pfpdf/compare/v0.6.0...v0.7.0) (2026-11-26)


### Features

* **template:** support Git repository root templates ([#59](https://github.com/pfnet-research/pfpdf/issues/59)) ([a25c6f1](https://github.com/pfnet-research/pfpdf/commit/a25c6f19dfc7db959ef774d47f0a268cdd32b293))


### Bug Fixes

* **pdf:** omit presenter notes and diagnose clipped slides ([#58](https://github.com/pfnet-research/pfpdf/issues/58)) ([e33d573](https://github.com/pfnet-research/pfpdf/commit/e33d5734e2ee16765d62873e43dad58dee087f18))

## [0.6.0](https://github.com/pfnet-research/pfpdf/compare/v0.5.0...v0.6.0) (2026-11-26)


### Features

* **slides:** give every bundled template a slide variant ([#56](https://github.com/pfnet-research/pfpdf/issues/56)) ([b214008](https://github.com/pfnet-research/pfpdf/commit/b214008eeb3261770b7a7059a45cf00d313e52e7))

## [0.5.0](https://github.com/pfnet-research/pfpdf/compare/v0.4.1...v0.5.0) (2026-11-22)


### Features

* **slides:** build PDF slides from Markdown with template-owned layouts ([#54](https://github.com/pfnet-research/pfpdf/issues/54)) ([348f723](https://github.com/pfnet-research/pfpdf/commit/348f723f5884b0aed3345b07e70c93e721e64bc8))


### Bug Fixes

* **release:** allow npm registry propagation ([#52](https://github.com/pfnet-research/pfpdf/issues/52)) ([60940bf](https://github.com/pfnet-research/pfpdf/commit/60940bfab594d7741cbcd4627744417c8a1a6e29))

## [0.4.1](https://github.com/pfnet-research/pfpdf/compare/v0.4.0...v0.4.1) (2026-11-20)


### Bug Fixes

* **deps:** patch glob cancellation and minimatch amplification ([#46](https://github.com/pfnet-research/pfpdf/issues/46)) ([adfd71f](https://github.com/pfnet-research/pfpdf/commit/adfd71fba966a7c150a76cd5a541ae307ae96592))

## [0.4.0](https://github.com/pfnet-research/pfpdf/compare/v0.3.0...v0.4.0) (2026-10-31)


### Features

* **input:** infer omitted titles from headings and input names ([#44](https://github.com/pfnet-research/pfpdf/issues/44)) ([2bad35b](https://github.com/pfnet-research/pfpdf/commit/2bad35b020f8aa4735373af7bfb26784e2f440e1))
* **input:** parse front matter in every input file ([#35](https://github.com/pfnet-research/pfpdf/issues/35)) ([e99c739](https://github.com/pfnet-research/pfpdf/commit/e99c7395efc613a716de73253ce5aa9264947250))
* **markdown:** render footnotes at the bottom of reference pages ([#38](https://github.com/pfnet-research/pfpdf/issues/38)) ([4b0fcf1](https://github.com/pfnet-research/pfpdf/commit/4b0fcf123ea4a52818f17118761d4284b75553a2))
* **outline:** nest PDF bookmarks by heading level ([#42](https://github.com/pfnet-research/pfpdf/issues/42)) ([ee652f7](https://github.com/pfnet-research/pfpdf/commit/ee652f768e31f6e4a9fa26efa17ff73a4a6baf67))
* **template:** allow omitting the cover independently of contents ([#36](https://github.com/pfnet-research/pfpdf/issues/36)) ([f473497](https://github.com/pfnet-research/pfpdf/commit/f473497d69b9bf49ba180410cf0d4c23bc37b50e))
* **typography:** enable Japanese inter-script spacing ([#39](https://github.com/pfnet-research/pfpdf/issues/39)) ([b9dda10](https://github.com/pfnet-research/pfpdf/commit/b9dda10593e966faec9f0ec389446f8bc21152f5))


### Bug Fixes

* **doctor:** preserve browser launch failure diagnostics ([#31](https://github.com/pfnet-research/pfpdf/issues/31)) ([64950f6](https://github.com/pfnet-research/pfpdf/commit/64950f62bc456033306c421a50bad39ae2c08fc7))
* **markdown:** join source soft breaks in Japanese prose ([#40](https://github.com/pfnet-research/pfpdf/issues/40)) ([23c725a](https://github.com/pfnet-research/pfpdf/commit/23c725a82fb9acffd1db354ea0738c2954624b57))
* **metadata:** keep author lists as fallback and infer language ([#32](https://github.com/pfnet-research/pfpdf/issues/32)) ([9d5cbe3](https://github.com/pfnet-research/pfpdf/commit/9d5cbe3e6dda90085c94923dbf45a94f74f22a9d))
* **resources:** retain image source locations in load failures ([#41](https://github.com/pfnet-research/pfpdf/issues/41)) ([fb41737](https://github.com/pfnet-research/pfpdf/commit/fb41737fbb74dd37cad31075de4e68a9427ac0fb))
* **templates:** preserve GFM table column alignment ([#30](https://github.com/pfnet-research/pfpdf/issues/30)) ([726c502](https://github.com/pfnet-research/pfpdf/commit/726c502a42a275babffdc98acd6ec662e7aa7ef7))

## [0.3.0](https://github.com/pfnet-research/pfpdf/compare/v0.2.1...v0.3.0) (2026-10-29)


### Features

* **input:** allow unknown front matter with optional strict validation ([#17](https://github.com/pfnet-research/pfpdf/issues/17)) ([e550546](https://github.com/pfnet-research/pfpdf/commit/e55054663a23b9f18d45ae64689d5c0dc9deb4c2))
* **mermaid:** measure labels with the bundled font and default to ELK ([#12](https://github.com/pfnet-research/pfpdf/issues/12)) ([df3e369](https://github.com/pfnet-research/pfpdf/commit/df3e3698d9049f51f7366f730b2574d6e440c53f))


### Bug Fixes

* **markdown:** accept three or more underscores for page breaks ([#11](https://github.com/pfnet-research/pfpdf/issues/11)) ([f17faa5](https://github.com/pfnet-research/pfpdf/commit/f17faa528e5d7b0b1458c9411119f7ecfea2c6cf))
* **mermaid:** render Gantt diagrams with the server-side DOM ([#16](https://github.com/pfnet-research/pfpdf/issues/16)) ([15727af](https://github.com/pfnet-research/pfpdf/commit/15727af3a4973267645c0a31d87934e5de7167bd))
* **site:** preserve custom domains across Pages deployments ([#9](https://github.com/pfnet-research/pfpdf/issues/9)) ([625df5c](https://github.com/pfnet-research/pfpdf/commit/625df5c29f1c3b25c23b8dfb7a29191d37ca446a))

## [0.2.1](https://github.com/pfnet-research/pfpdf/compare/v0.2.0...v0.2.1) (2026-10-28)


### Bug Fixes

* **deps:** update vulnerable runtime and site dependencies ([#7](https://github.com/pfnet-research/pfpdf/issues/7)) ([26274d1](https://github.com/pfnet-research/pfpdf/commit/26274d160d5e6814d0d9b1104749249c6fe72ffb))

## [0.2.0](https://github.com/pfnet-research/pfpdf/compare/v0.1.0...v0.2.0) (2026-08-20)


### ⚠ BREAKING CHANGES

* remove Docker renderer support ([#4](https://github.com/pfnet-research/pfpdf/issues/4))

### Features

* enable configuration via Markdown files ([#6](https://github.com/pfnet-research/pfpdf/issues/6)) ([0cdb40b](https://github.com/pfnet-research/pfpdf/commit/0cdb40bb3180ef2f00ea6484a279b3d97dae436a))
* implement release process ([#1](https://github.com/pfnet-research/pfpdf/issues/1)) ([b8a7c74](https://github.com/pfnet-research/pfpdf/commit/b8a7c743ef57ff3b318785944bf32c99c7ae23b6))
* support template selection in Markdown front matter ([#5](https://github.com/pfnet-research/pfpdf/issues/5)) ([2591779](https://github.com/pfnet-research/pfpdf/commit/2591779a51dfe151948c90c653da31bec39405b5))


### Bug Fixes

* **release:** strengthen tag and artifact verification ([#3](https://github.com/pfnet-research/pfpdf/issues/3)) ([0d1df8d](https://github.com/pfnet-research/pfpdf/commit/0d1df8daff2b8fdad6e1831f8f8fc1bbd60098d8))


### Code Refactoring

* remove Docker renderer support ([#4](https://github.com/pfnet-research/pfpdf/issues/4)) ([d836f70](https://github.com/pfnet-research/pfpdf/commit/d836f7072cc9f768d6c5c7a27c311ad157b2aa0d))

## 0.1.0 (2026-08-18)

- Initial public npm package.
