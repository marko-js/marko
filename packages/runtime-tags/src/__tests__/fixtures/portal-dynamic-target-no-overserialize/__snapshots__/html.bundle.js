// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let hits = 0;
	_html("<button id=a>A</button>");
	const $portal_target = input.target;
	const $portal_mask = _portal_class_item($portal_target, "on", input.on) | _portal_attr($portal_target, "data-big", JSON.stringify(input.big)) << 1;
	_portal_resume($scope0_id, 0, 1, {
		"S2": $portal_target,
		"S1": $portal_mask
	}, 1, "S2");
	_html(`<output>${_text_mark($scope0_id, "a", hits)}</output>`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && input.target,
		f: _write_if($scope0_reason, 1) && input.on,
		g: _write_if($scope0_reason, 0) && input.big,
		i: hits
	});
}, 1);
