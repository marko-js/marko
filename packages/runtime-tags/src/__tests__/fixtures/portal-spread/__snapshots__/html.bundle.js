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
	_script($scope0_id, "a0");
	_script($scope0_id, "a1");
	_scope($scope0_id, { d: open });
}, 1);
