// tags/plain-child.marko
const $template$1 = "<p>t=<!></p>";
const $walks$1 = "Db%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/plain-child.marko": "__tests__/tags/plain-child.marko;Db%;<p>t=<!></p>" });
var plain_child_default = _template("__tests__/tags/plain-child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<p>t=${_text_mark($scope0_id, "#text/0", input.a + input.b, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>`);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/plain-child.marko/setup/input_a+input_b#0", (($fg__input_a ? " input_a" : "") + ($fg__input_b ? " input_b" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_a: _write_if($scope0_reason, 2) && $ui__input_a__OR__input_b && input.a,
		input_b: _write_if($scope0_reason, 1) && $ui__input_a__OR__input_b && input.b
	}, "__tests__/tags/plain-child.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || ($fg__input_a && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = "<button>+</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>+</button><!><!>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/tab#4"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_x = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let tab = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			plain_child_default({
				a: tab,
				b: input.x
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_x#3");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_x && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_x#3", "input_x");
	_patch_let($scope0_id, "__tests__/template.marko/fill/tab#1", tab);
	_scope($scope0_id, {
		input_x: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.x,
		tab
	}, "__tests__/template.marko", 0, {
		input_x: ["input.x"],
		tab: "1:6"
	}) || $fg__input_x && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 1));
}, 1);
