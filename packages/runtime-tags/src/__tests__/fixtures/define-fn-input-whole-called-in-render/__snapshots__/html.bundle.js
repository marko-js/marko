// template.marko
function refOf(input) {
	return input.getRef();
}
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "a1");
	const Keeper = { content: _content("a2", (input) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const ref = refOf(input);
		_html(`<button>press</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a3");
		_scope($scope1_id, { d: ref });
	}, $scope0_id) };
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	Keeper.content({ getRef: _resume_scoped(function() {
		return el;
	}, "a0", $scope0_id) });
	_scope($scope0_id, {});
}, 1);
