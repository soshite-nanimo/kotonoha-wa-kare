'use strict';
/* global Monogatari, monogatari */

/**
 * =============================================================================
 * ここはすべてのカスタムJavaScriptコードを記述するファイルです。
 * 行いたいことに応じて、このファイル内にはコードを追加できる場所が3箇所あります。
 *
 * 1. $_ready関数の外側: この時点ではページが完全に読み込まれていない可能性がありますが、
 *    Monogatariとやり取りして新しいアクション、コンポーネント、ラベル、キャラクターなどを登録できます。
 *
 * 2. $_ready関数の内側: この時点ではページが読み込まれており、
 *    ページ上のHTML要素とやり取りできるようになります。
 *
 * 3. init関数の内側: この時点ではMonogatariの初期化が完了し、
 *    内部処理用のイベントリスナーの登録、アセットの事前読み込み（有効な場合）が終わり、
 *    ゲームをプレイする準備が整っています。
 *
 * $_ready関数は常にこのファイルの最後に配置するようにしてください。
 * =============================================================================
 **/

const { $_ready, $_ } = Monogatari;

const CHAPTERS = [
    { label: 'Chapter1', name: '第1章' },
    { label: 'Chapter2', name: '第2章' },
    { label: 'Chapter3', name: '第3章' },
    { label: 'Chapter4', name: '第4章' },
    { label: 'Chapter5', name: '第5章' },
];
const BACK_BUTTON =
    '<svg class="svg-inline--fa fa-arrow-left fa-w-14 top left" data-action="back" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="arrow-left" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"></path></svg>';

monogatari.translation('日本語', {
    Chapters: '章を選択',
});

class ChapterScreen extends Monogatari.ScreenComponent {
    onStateUpdate(property, oldValue, newValue) {
        if (property === 'open') {
            this.classList.toggle('active', newValue === true);
        }
        return Promise.resolve();
    }

    render() {
        const buttons = CHAPTERS.map(
            ({ label, name }) =>
                `<button data-action="jump-to-chapter" data-chapter="${label}">${name}</button>`,
        ).join('');

        return `
            <div class="chapter-list">
                <h2 data-string="Chapters">Chapters</h2>
                ${buttons}
                <button data-action="back">戻る</button>
            </div>
        `;
    }

    render() {
        const buttons = CHAPTERS.map(
            ({ label, name }) =>
                `<button data-action="jump-to-chapter" data-chapter="${label}">${name}</button>`,
        ).join('');

        return `
            ${BACK_BUTTON}
            <div class="chapter-list">
                <h2 data-string="Chapters">Chapters</h2>
                ${buttons}
            </div>
        `;
    }
}

ChapterScreen.tag = 'chapter-screen';
monogatari.registerComponent(ChapterScreen);

// 1. $_ready関数の外側:

monogatari.debug.level(5);

$_ready(() => {
    // 2. $_ready関数の内側:

    monogatari.init('#monogatari').then(() => {
        // 3. init関数の内側:

        monogatari.component('main-menu').addButtonAfter('Load', {
            string: 'Chapters',
            data: { action: 'open-screen', open: 'chapter' },
        });

        monogatari.registerListener('jump-to-chapter', {
            callback: (event) => {
                const { chapter } = event.target.closest('[data-chapter]').dataset;

                monogatari
                    .onStart()
                    .then(() => {
                        monogatari.showScreen('game');
                        monogatari.global('playing', true);
                        return monogatari.run(`jump ${chapter}`);
                    })
                    // eslint-disable-next-line no-console
                    .catch((reason) => console.error('章の開始に失敗しました:', reason));
            },
        });
    });
});
