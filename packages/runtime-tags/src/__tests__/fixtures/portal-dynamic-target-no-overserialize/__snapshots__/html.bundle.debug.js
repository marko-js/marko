// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let hits = 0;
	_html("<button id=a>A</button>");
	const $portal_target = input.target;
	const $portal_mask = _portal_class_item($portal_target, "on", input.on) | _portal_attr($portal_target, "data-big", JSON.stringify(input.big)) << 1;
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#1/portal", 1, {
		"Portal:2": $portal_target,
		"Portal:1": $portal_mask
	}, 1);
	_html(`<output>${_text_mark($scope0_id, "#text/0", hits)}</output>`);
	_script($scope0_id, "__tests__/template.marko_0_hits#8");
	_scope($scope0_id, {
		input_target: _write_if($scope0_reason, 2) && input.target,
		input_on: _write_if($scope0_reason, 1) && input.on,
		input_big: _write_if($scope0_reason, 0) && input.big,
		hits
	}, "__tests__/template.marko", 0, {
		input_target: ["input.target"],
		input_on: ["input.on"],
		input_big: ["input.big"],
		hits: "1:6"
	});
}, 1);
