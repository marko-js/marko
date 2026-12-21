// tags/child.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko; ;<div></div>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_color = _write_guard($scope0_reason, 0), $fg__input_color = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_class(input.color, $scope0_id, "#div/0", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "#div/0", $wg__input_color)}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect/input_color#0", $wg__input_color, $fg__input_color);
	_scope($scope0_id, { input_color: input.color }, "__tests__/tags/child.marko", 0, { input_color: ["input.color"] }) || $fg__input_color && _patch_write($scope0_id, "PatchMarkedWrite:input_color", input.color, !_server_guard($scope0_reason, 0));
	$wg__input_color || _resume_branch($scope0_id);
});

// template.marko
const $template = "<button>Toggle</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>Toggle</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html(`<button>Toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0, "#childScope/0");
			child_default({ color: "red" });
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
