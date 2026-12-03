/* global monogatari */

// ゲーム内で使用されるメッセージを定義
monogatari.action('message').messages({
	'Help': {
		title: 'Help',
		subtitle: 'Some useful Links',
		body: `
			<p><a href='https://developers.monogatari.io/documentation/'>Documentation</a> - Everything you need to know.</p>
			<p><a href='https://monogatari.io/demo/'>Demo</a> - A simple Demo.</p>
		`
	}
});

// ゲーム内で使用される通知を定義
monogatari.action('notification').notifications({
	'Welcome': {
		title: 'Welcome',
		body: 'This is the Monogatari VN Engine',
		icon: ''
	}
});

// ゲーム内で使用される Particles JS の設定を定義
monogatari.action('particles').particles({

});

// ゲーム内で使用されるキャンバスオブジェクトを定義
monogatari.action('canvas').objects({

});

// この素晴らしいゲームの制作に関わった人々のクレジット
monogatari.configuration('credits', {

});

// メニューの設定を定義
monogatari.translation('日本語', {
	'Start': 'はじめから',
	'Load': 'つづきから',
	'Settings': '設定',
	'Help': '遊び方'
});

// ゲームの画像ギャラリーで利用可能になる画像を定義
monogatari.assets('gallery', {

});

// ゲーム内で使用される BGM（音楽）を定義
monogatari.assets('music', {
	'theme': 'behind_the_smoke.m4a',
});

// ゲーム内で使用されるボイスファイルを定義
monogatari.assets('voices', {

});

// ゲーム内で使用される効果音を定義
monogatari.assets('sounds', {

});

// ゲーム内で使用される動画を定義
monogatari.assets('videos', {

});

// ゲーム内で使用される画像を定義
monogatari.assets('images', {

});

// 各シーンの背景画像を定義
monogatari.assets('scenes', {
	'scene1': '01-josepmonter-station-3606107_640.jpg',
	'scene2': '02-yeojin-yun-QFkU2IM7vGo-unsplash.jpg',
});

// 登場人物（キャラクター）を定義
monogatari.characters({
	'y': {
		name: 'Yui',
		color: 'rgb(91, 202, 255)'
	}
});

// スタート
monogatari.script({
	'Start': [
		'jump Chapter1',
	],

	'Chapter1End': [
		'jump Chapter2',
	],
	'Chapter2End': [
		'jump Chapter3',
	],
	'Chapter3End': [
		'jump Chapter4',
	],
	'Chapter4End': [
		'jump Chapter5',
	],
	'Chapter5End': [
		'end',
	],
});
