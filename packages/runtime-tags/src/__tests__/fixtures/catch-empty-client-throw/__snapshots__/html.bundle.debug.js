// template.marko
function boom() {
	throw new Error("boom");
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $failed__closures = new Set();
	let failed = 0;
	_html(`<button>fail</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "#text/0", failed >= 1 ? boom() : "first")}</span>`);
		_subscribe($failed__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko/subscribe/failed#1");
	}, void 0, 1);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<span>${_text_mark($scope2_id, "#text/0", failed >= 2 ? boom() : "second")}</span>`);
		_subscribe($failed__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:failed/4": 1
		}, "__tests__/template.marko", "10:2"), "__tests__/template.marko/subscribe/failed#2");
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "#text/0", err.message, _write_guard($scope3_reason, 0))}</b>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "12:4");
	}, 0, "__tests__/template.marko/content#3");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		failed,
		"ClosureScopes:failed/4": $failed__closures
	}, "__tests__/template.marko", 0, { failed: "4:6" });
}, 1);
