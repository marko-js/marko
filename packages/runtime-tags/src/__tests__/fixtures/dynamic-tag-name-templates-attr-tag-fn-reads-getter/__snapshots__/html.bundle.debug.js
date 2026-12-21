// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { input_item_onPress: input.item?.onPress }, "__tests__/tags/child.marko", 0, { input_item_onPress: ["input.item.onPress"] });
});

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "__tests__/template.marko/getter/el#0");
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	_dynamic_tag($scope0_id, "#text/1", input.show && child_default, { item: attrTag({ onPress: _resume_scoped(function() {
		show(el);
	}, "__tests__/template.marko/fn/$onPress#1", $scope0_id) }) }, 0, 0, _write_guard($scope0_reason, 0));
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
