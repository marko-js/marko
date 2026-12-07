// tags/child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: input.item?.onPress });
});

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "a1");
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", input.show && child_default, { item: attrTag({ onPress: _resume_scoped(function() {
		show(el);
	}, "a0", $scope0_id) }) }, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, {});
}, 1);
