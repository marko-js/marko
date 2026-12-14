// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "#button/0")}<div`);
	_attrs_content({
		id: "a",
		...open ? {
			title: "blue",
			class: "light",
			style: "color:red"
		} : {}
	}, "#div/1", $scope0_id, "div");
	_html(`</div>${_el_mark($scope0_id, "#div/1")}`);
	_portal_attr("#a", "data-mode", "extra");
	_portal_class("#a", "extra");
	_portal_style_item("#a", "--x", "1!important");
	let value = "test";
	_html(`<input${_attr_input_value($scope0_id, "#input/2", value, _resume_scoped((_new_value) => value = _new_value, "__tests__/template.marko_0/valueChange", $scope0_id))}${_attrs_partial({
		id: "partial",
		...open ? { title: "hint" } : {}
	}, {
		value: 1,
		valueChange: 1
	}, "#input/2", $scope0_id, "input")}>${_el_mark($scope0_id, "#input/2")}`);
	_portal_attr("#partial", "data-other", "yes");
	_portal_class("#partial", "keep");
	_script($scope0_id, "__tests__/template.marko_0_open#5");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, {
		open: "1:6",
		"EventAttributes:#div/1": ["...open ? { title: \"blue\", class: \"light\", style: \"color:red\" } : {}", "3:17"],
		"ControlledHandler:#input/2": ["valueChange"]
	});
}, 1);
