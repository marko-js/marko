// tags/child.marko
_shells({ b: "b; ;<div></div>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_color = _write_guard($scope0_reason, 0), $fg__input_color = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_class(input.color, $scope0_id, "a", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "a", $wg__input_color)}`);
	_script($scope0_id, "b0", $wg__input_color, $fg__input_color);
	_scope($scope0_id, { d: input.color }) || $fg__input_color && _patch_write($scope0_id, "xd", input.color, !_server_guard($scope0_reason, 0));
	$wg__input_color || _resume_branch($scope0_id);
});

// template.marko
_shells({ a: "a !a0; b%;<button>Toggle</button><!><!>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html(`<button>Toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0);
			child_default({ color: "red" });
			_patch_child_end();
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", show);
	_scope($scope0_id, { c: show });
}, 1);
