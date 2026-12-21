// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Btn = { content: _content("__tests__/template.marko/content#1", (input) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button${_attrs(input, "#button/0", $scope1_id, "button")}>press</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect/input#2");
		_scope($scope1_id, {}, "__tests__/template.marko", "4:2", { "EventAttributes:#button/0": ["...input", "5:14"] });
	}, $scope0_id) };
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	Btn.content({ onClick: _resume_scoped(function() {
		show(_el_read_error);
	}, "__tests__/template.marko/fn/$onClick#0", $scope0_id) });
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
