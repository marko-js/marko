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
		} : { title: "red" }
	}, "#div/1", $scope0_id, "div");
	_html(`</div>${_el_mark($scope0_id, "#div/1")}`);
	_portal_attr("#a", "data-mode", "extra");
	_portal_class("#a", "extra");
	_portal_style_item("#a", "--x", "1!important");
	_script($scope0_id, "__tests__/template.marko_0_open#3");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, {
		open: "1:6",
		"EventAttributes:#div/1": ["...open ? { title: \"blue\", class: \"light\", style: \"color:red\" } : { title: \"red\" }", "3:17"]
	});
}, 1);
