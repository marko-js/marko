// template.marko
_shells({ a: "a Q=a; ;<style></style><div class=box>box</div>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`${_style_html(`${_escape_style_value(input.color, $scope0_id, "a", "--M_a0", $scope0_reason, 0)};`)}${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<div class=box>box</div>`);
	_scope($scope0_id, {});
}, 1);
