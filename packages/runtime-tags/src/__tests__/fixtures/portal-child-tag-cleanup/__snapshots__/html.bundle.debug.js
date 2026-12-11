// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $portal_mask = _portal_class_item("body", "on", input.on) | _portal_class_item("body", "other", input.other) << 1 | _portal_attr("body", "data-x", input.x) << 2 | _portal_style_item("body", "--z", input.z) << 3;
	_portal_resume($scope0_id, "__tests__/tags/child.marko_0_#portal_resume#0/portal", $portal_mask, { "Portal:0": $portal_mask }, _write_guard($scope0_reason, 0));
	_html("<span>child</span>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_on: _write_if($scope0_reason, 2) && input.on,
		input_other: _write_if($scope0_reason, 1) && input.other
	}, "__tests__/tags/child.marko", 0, {
		input_on: ["input.on"],
		input_other: ["input.other"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_portal_class("body", "other");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#2/portal", 1);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			child_default({
				on: true,
				other: false,
				x: "hello",
				z: "10px"
			});
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button id=toggle>Toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
