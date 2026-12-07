// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Btn = { content: _content("a1", (input) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button${_attrs(input, "a", $scope1_id, "button")}>press</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a2");
		_scope($scope1_id, {});
	}, $scope0_id) };
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	Btn.content({ onClick: _resume_scoped(function() {
		show(_el_read_error);
	}, "a0", $scope0_id) });
	_scope($scope0_id, {});
}, 1);
