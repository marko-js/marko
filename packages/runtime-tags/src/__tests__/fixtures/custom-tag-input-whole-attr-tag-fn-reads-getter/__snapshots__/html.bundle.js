// tags/child.marko
function itemOf(input) {
	return input.item;
}
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const item = itemOf(input);
	_html(`<button>press</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { e: item?.onPress });
});

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "a1");
	_html(`<div></div>${_el_mark($scope0_id, "a")}`);
	child_default({ item: attrTag({ onPress: _resume_scoped(function() {
		show(el);
	}, "a0", $scope0_id) }) });
	_scope($scope0_id, {});
}, 1);
