// template.marko
function boom() {
	throw new Error("nope");
}
function rendered(value) {
	document.body.dataset.bodyRendered = "1";
	return value;
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "#text/0", rendered(show))}</span>${_escape(boom())}`);
				_subscribe($show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "11:4"), "__tests__/template.marko/subscribe/show#1");
			}, void 0, (err) => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "#text/0", err.message, _write_guard($scope3_reason, 0))}</p>`);
				_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "14:6");
			}, 0, "__tests__/template.marko/content#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:show/3": $show__closures }, "__tests__/template.marko", 0);
}, 1);
