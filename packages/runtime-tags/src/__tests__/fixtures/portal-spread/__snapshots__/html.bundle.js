// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "a")}<div`);
	_attrs_content({
		id: "a",
		title: "blue",
		class: "light",
		style: "color:red"
	}, "b", $scope0_id, "div");
	_html(`</div>${_el_mark($scope0_id, "b")}`);
	_portal_attr("#a", "data-mode", "extra");
	_portal_class("#a", "extra");
	_portal_style_item("#a", "--x", "1!important");
	let value = "test";
	_html(`<input${_attr_input_value($scope0_id, "c", value, _resume_scoped((_new_value) => value = _new_value, "a0", $scope0_id))}${_attrs_partial({
		id: "partial",
		title: "hint"
	}, {
		value: 1,
		valueChange: 1
	}, "c", $scope0_id, "input")}>${_el_mark($scope0_id, "c")}`);
	_portal_attr("#partial", "data-other", "yes");
	_portal_class("#partial", "keep");
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_scope($scope0_id, { f: open });
}, 1);
