// template.marko
function boom() {
	throw new Error("inner placeholder");
}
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
					const $scope5_id = _scope_id();
					_await($scope5_id, "#text/0", resolveAfter("inner", 1), (x) => {
						const $scope7_id = _scope_id();
						_html(`<span>${_escape(x)}</span>`);
					}, 0);
				}, () => {
					_scope_reason();
					const $scope6_id = _scope_id();
					_html(`<u>inner loading ${_escape(boom())}</u>`);
				}, void 0, "__tests__/template.marko/content#3");
				_await($scope2_id, "#text/1", resolveAfter("outer", 2), (y) => {
					const $scope8_id = _scope_id();
					_html(`<div>${_escape(y)}</div>`);
				}, 0);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("<i>outer loading</i>");
			}, (err) => {
				const $scope4_reason = _scope_reason();
				const $scope4_id = _scope_id();
				_html(`<b>${_text_mark($scope4_id, "#text/0", err.message, _write_guard($scope4_reason, 0))}</b>`);
				_write_if($scope4_reason, 0) && _scope($scope4_id, {}, "__tests__/template.marko", "11:6");
			}, "__tests__/template.marko/content#1", "__tests__/template.marko/content#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
