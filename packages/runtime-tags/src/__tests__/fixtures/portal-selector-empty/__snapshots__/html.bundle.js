// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	let to = "#a";
	let empty = "aside:empty";
	_html(`<button id=go>toggle</button>${_el_mark($scope0_id, "a")}<section></section><section></section><aside></aside><aside></aside><div id=a></div><div class=next></div><div class=next></div>`);
	const $portal_mask = _portal_attr("section:empty", "data-on", open);
	_portal_resume($scope0_id, 0, 1, {
		"S1": "section:empty",
		"S0": $portal_mask
	}, 1, "S1");
	_portal_body("section:empty", () => {
		_scope_id();
		_html("<span>static</span>");
	});
	const $portal_target = empty;
	const $portal_mask2 = _portal_attr($portal_target, "data-on", open);
	_portal_resume($scope0_id, 0, 1, {
		"S3": $portal_target,
		"S2": $portal_mask2
	}, 1, "S3");
	_portal_body($portal_target, () => {
		_scope_id();
		_html("<span>dynamic</span>");
	});
	const $portal_target2 = to;
	const $portal_mask3 = _portal_attr($portal_target2, "data-to", to);
	_portal_resume($scope0_id, 0, 1, {
		"S5": $portal_target2,
		"S4": $portal_mask3
	}, 1, "S5");
	_portal_body($portal_target2, () => {
		_scope_id();
		_html("<span>moved</span>");
	}, $scope0_id, "g", 1);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		h: open,
		j: empty
	});
}, 1);
