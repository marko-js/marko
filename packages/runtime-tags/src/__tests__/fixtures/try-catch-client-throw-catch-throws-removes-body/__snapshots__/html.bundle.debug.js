// template.marko
function boom(message) {
	throw new Error(message);
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $fail__closures = new Set();
	let fail = false;
	_html(`<button class=fail>fail</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button class=inner>inner</button>${_el_mark($scope1_id, "#button/0")}<span>${_text_mark($scope1_id, "#text/1", fail ? boom("body") : "ok")}</span>`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_subscribe($fail__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko/subscribe/fail#2");
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<i>caught ${_escape(boom("catch"))}</i>`);
	}, 0, "__tests__/template.marko/content#3");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:fail/3": $fail__closures }, "__tests__/template.marko", 0);
}, 1);
