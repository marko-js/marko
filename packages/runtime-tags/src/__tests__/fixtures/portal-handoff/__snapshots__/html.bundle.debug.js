// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button id=go>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	const $portal_mask = _portal_class_item("body", "active", open) | _portal_style_item("body", "--flag", open && 1) << 1 | _portal_attr("body", "data-mode", open && "first") << 2;
	_portal_resume($scope0_id, 0, $portal_mask, { "Portal:0": $portal_mask }, 1);
	const $portal_mask2 = _portal_class_item("body", "active", !open) | _portal_style_item("body", "--flag", !open && 2) << 1 | _portal_attr("body", "data-mode", !open && "second") << 2;
	_portal_resume($scope0_id, 0, $portal_mask2, { "Portal:1": $portal_mask2 }, 1);
	_html("<div id=target></div>");
	const $portal_mask3 = _portal_class_item("#target", "enabled", open);
	const $portal_style = _portal_style("#target", open ? "--mode:on" : "");
	_portal_resume($scope0_id, 0, $portal_mask3 || $portal_style, {
		"Portal:4": "#target",
		"Portal:3": $portal_mask3,
		"Portal:2": $portal_style
	}, 1, "Portal:4");
	const $portal_class = _portal_class("#target", open ? "" : "enabled");
	const $portal_style2 = _portal_style("#target", open ? "" : "--mode:off");
	_portal_resume($scope0_id, 0, $portal_class || $portal_style2, {
		"Portal:7": "#target",
		"Portal:5": $portal_class,
		"Portal:6": $portal_style2
	}, 1, "Portal:7");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
