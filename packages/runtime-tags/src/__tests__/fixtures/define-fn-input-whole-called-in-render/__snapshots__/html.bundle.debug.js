// template.marko
function refOf(input) {
	return input.getRef();
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "__tests__/template.marko/getter/el#0");
	const Keeper = { content: _content("__tests__/template.marko/content#2", (input) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const ref = refOf(input);
		_html(`<button>press</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#3");
		_scope($scope1_id, { ref }, "__tests__/template.marko", "4:2", { ref: "5:10" });
	}, $scope0_id) };
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	Keeper.content({ getRef: _resume_scoped(function() {
		return el;
	}, "__tests__/template.marko/fn/$getRef#1", $scope0_id) });
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
