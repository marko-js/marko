// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	let to = "#a";
	let empty = "aside:empty";
	_html(`<button id=go>toggle</button>${_el_mark($scope0_id, "#button/0")}<section></section><section></section><aside></aside><aside></aside><div id=a></div><div class=next></div><div class=next></div>`);
	const $portal_mask = _portal_attr("section:empty", "data-on", open);
	_portal_resume($scope0_id, 0, 1, {
		"Portal:1": "section:empty",
		"Portal:0": $portal_mask
	}, 1, "Portal:1");
	_portal_body("section:empty", () => {
		const $scope1_id = _scope_id();
		_html("<span>static</span>");
	});
	const $portal_target = empty;
	const $portal_mask2 = _portal_attr($portal_target, "data-on", open);
	_portal_resume($scope0_id, 0, 1, {
		"Portal:3": $portal_target,
		"Portal:2": $portal_mask2
	}, 1, "Portal:3");
	_portal_body($portal_target, () => {
		const $scope2_id = _scope_id();
		_html("<span>dynamic</span>");
	});
	const $portal_target2 = to;
	const $portal_mask3 = _portal_attr($portal_target2, "data-to", to);
	_portal_resume($scope0_id, 0, 1, {
		"Portal:5": $portal_target2,
		"Portal:4": $portal_mask3
	}, 1, "Portal:5");
	_portal_body($portal_target2, () => {
		const $scope3_id = _scope_id();
		_html("<span>moved</span>");
	}, $scope0_id, "#portal/6", 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		empty
	}, "__tests__/template.marko", 0, {
		open: "1:6",
		empty: "3:6"
	});
}, 1);
