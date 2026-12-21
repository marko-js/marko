// template.marko
function boom(message) {
	throw new Error(message);
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $fail__closures = new Set();
	let fail = false;
	_html(`<button>fail</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", fail ? boom("body") : "ok")}</p>`);
			_subscribe($fail__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), "__tests__/template.marko/subscribe/fail#1");
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html(`<i>inner</i>${_escape(boom("catch"))}`);
		}, 0, "__tests__/template.marko/content#3");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, _write_guard($scope3_reason, 0))}</b>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "14:4");
	}, 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:fail/3": $fail__closures }, "__tests__/template.marko", 0);
}, 1);
