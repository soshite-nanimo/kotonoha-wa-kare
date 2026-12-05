'use strict';

(() => {
	// Google アナリティクス (GA4) の測定 ID（例: 'G-ABC123DEF4'）を設定してください
	const GA_MEASUREMENT_ID = 'G-JHQ7STF07Q';

	// 未設定時やローカル環境・デスクトップ版では計測しない
	if (!GA_MEASUREMENT_ID || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
		return;
	}

	const { protocol, hostname } = window.location;
	const isHttp = protocol === 'http:' || protocol === 'https:';
	const isLocal = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '';
	if (!isHttp || isLocal) {
		return;
	}

	window.dataLayer = window.dataLayer || [];
	function gtag() {
		window.dataLayer.push(arguments);
	}
	window.gtag = gtag;

	const script = document.createElement('script');
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
	document.head.appendChild(script);

	gtag('js', new Date());
	gtag('config', GA_MEASUREMENT_ID);
})();
