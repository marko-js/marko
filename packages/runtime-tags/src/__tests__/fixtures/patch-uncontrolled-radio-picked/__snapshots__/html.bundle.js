// template.marko
_shells({
	a: "a; ;<form></form>",
	a1: "a1; ;<input type=radio name=size>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<form>");
	_for_of([
		"s",
		"m",
		"l"
	], (size) => {
		const $scope1_id = _scope_id(), $ui__input_size = _unfilled_if($scope0_reason, 0);
		_html(`<input${_attr_input_checkedValue($scope1_id, "a", input.size, 0, size, 1, $scope0_reason, 0)} type=radio name=size>${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 0))}`);
		$ui__input_size && _patch_write($scope1_id, "wc", size, 1);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
		_scope($scope1_id, {
			c: $ui__input_size && size,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a1", 0, 0);
	_html(`</form>${_el_mark($scope0_id, "a")}`);
	_scope($scope0_id, {});
}, 1);
