// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "b", input.item.label, _write_guard($scope0_reason, 0))}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: input.onPress });
});

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", input.show && child_default, {
		onPress: _resume_scoped(function() {
			show(_el_read_error);
		}, "a0", $scope0_id),
		item: attrTag({ label: "x" })
	}, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, {});
}, 1);
