// tags/child.marko
function itemOf(input) {
	return input.item;
}
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const item = itemOf(input);
	_html(`<button>press</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { item_onPress: item?.onPress }, "__tests__/tags/child.marko", 0, { item_onPress: ["item.onPress", "4:8"] });
});

// template.marko
function show(getEl) {
	getEl().textContent = "pressed";
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const el = _el($scope0_id, "__tests__/template.marko/getter/el#0");
	_html(`<div></div>${_el_mark($scope0_id, "#div/0")}`);
	child_default({ item: attrTag({ onPress: _resume_scoped(function() {
		show(el);
	}, "__tests__/template.marko/fn/$onPress#1", $scope0_id) }) });
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
