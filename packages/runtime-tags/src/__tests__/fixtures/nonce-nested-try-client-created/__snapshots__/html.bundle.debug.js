// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_try($scope2_id, "#text/0", () => {
					_scope_reason();
					const $scope4_id = _scope_id();
					_html(`<script${_attr_nonce()}>window.fromInner = 1<\/script><style${_attr_nonce()}>.f { color: navy }</style>`);
				}, void 0, () => {
					_scope_reason();
					const $scope5_id = _scope_id();
					_html("inner");
				}, 0, "__tests__/template.marko/content#2");
			}, void 0, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("outer");
			}, 0, "__tests__/template.marko/content#1");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
