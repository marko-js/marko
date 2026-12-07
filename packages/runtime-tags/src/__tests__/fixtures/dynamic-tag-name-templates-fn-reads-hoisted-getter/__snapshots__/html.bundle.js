// tags/child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input.onPress });
});

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<div></div>${_el_mark($scope1_id, "a")}`);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 0, 0, 1);
	_dynamic_tag($scope0_id, "b", input.show && child_default, { onPress: _resume_scoped(function() {
		show(_hoist_read_error);
	}, "a0", $scope0_id) }, 0, 0, $wg__input_show);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
}, 1);
