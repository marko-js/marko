// template.marko
_shells({
	a: "a; ;<form></form>",
	a1: "a1; ;<select multiple><option value=a>A</option><option value=b>B</option><option value=c>C</option></select>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<form>");
	_for_of(["left", "chosen"], (name) => {
		const $scope1_id = _scope_id();
		_attr_select_value($scope1_id, "a", input.picks, 0, () => {
			_html(`<select${_attr_class(name, $scope1_id, "a", 0, 0)} multiple><option${_attr_option_value("a")}>A</option><option${_attr_option_value("b")}>B</option><option${_attr_option_value("c")}>C</option></select>`);
		}, 1, $scope0_reason, 0);
		_html(_el_mark($scope1_id, "a", _write_guard($scope0_reason, 0)));
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
		_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a1", 0, 0);
	_html(`</form>${_el_mark($scope0_id, "a")}`);
	_scope($scope0_id, {});
}, 1);
