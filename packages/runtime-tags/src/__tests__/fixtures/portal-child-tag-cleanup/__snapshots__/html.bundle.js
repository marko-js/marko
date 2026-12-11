// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $portal_mask = _portal_class_item("body", "on", input.on) | _portal_class_item("body", "other", input.other) << 1 | _portal_attr("body", "data-x", input.x) << 2 | _portal_style_item("body", "--z", input.z) << 3;
	_portal_resume($scope0_id, "b0", $portal_mask, { "S0": $portal_mask }, _write_guard($scope0_reason, 0));
	_html("<span>child</span>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && input.on,
		e: _write_if($scope0_reason, 1) && input.other
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_portal_class("body", "other");
	_portal_resume($scope0_id, "a0", 1);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			child_default({
				on: true,
				other: false,
				x: "hello",
				z: "10px"
			});
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button id=toggle>Toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { d: show });
}, 1);
