// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button id=go>toggle</button>${_el_mark($scope0_id, "a")}`);
	const $portal_mask = _portal_class_item("body", "active", open) | _portal_style_item("body", "--flag", open) << 1 | _portal_attr("body", "data-mode", open) << 2;
	_portal_resume($scope0_id, 0, $portal_mask, { "S0": $portal_mask }, 1);
	const $portal_mask2 = _portal_class_item("body", "active", true) | _portal_style_item("body", "--flag", 2) << 1 | _portal_attr("body", "data-mode", "second") << 2;
	_portal_resume($scope0_id, 0, $portal_mask2, { "S1": $portal_mask2 }, 1);
	_html("<div id=target></div>");
	const $portal_mask3 = _portal_class_item("#target", "enabled", open);
	const $portal_style = _portal_style("#target", "");
	_portal_resume($scope0_id, 0, $portal_mask3 || $portal_style, {
		"S4": "#target",
		"S3": $portal_mask3,
		"S2": $portal_style
	}, 1, "S4");
	const $portal_class = _portal_class("#target", "enabled");
	const $portal_style2 = _portal_style("#target", "--mode:off");
	_portal_resume($scope0_id, 0, $portal_class || $portal_style2, {
		"S7": "#target",
		"S5": $portal_class,
		"S6": $portal_style2
	}, 1, "S7");
	_script($scope0_id, "a0");
	_scope($scope0_id, { f: open });
}, 1);
