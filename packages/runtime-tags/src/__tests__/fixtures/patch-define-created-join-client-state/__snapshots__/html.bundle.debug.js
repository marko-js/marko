// template.marko
const $PlainChild_content__walks = "Db%l";
const $PlainChild_content__template = "<p>t=<!></p>";
const $template = "<button>+</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>+</button><!><!>",
	"__tests__/template.marko/shell#3": `__tests__/template.marko/shell#3 __tests__/template.marko/setup/tab#5;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($PlainChild_content__walks)};${$PlainChild_content__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_x = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const PlainChild = { content: _content("__tests__/template.marko/content#1", (input) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__input_b = _filled_guard($scope2_reason, 2);
		_html(`<p>t=${_text_mark($scope2_id, "#text/0", input.a + input.b, _write_guard($scope2_reason, 0) * 2, $scope2_reason, 0)}</p>`);
		!_client_guard($scope2_reason, 2) && _patch_render($scope2_id, "__tests__/template.marko/setup/input_a+input_b#6", $fg__input_b && "input_b", $scope2_reason, 0);
		_scope($scope2_id, {
			input_a: _write_if($scope2_reason, 2) && input.a,
			input_b: _write_if($scope2_reason, 1) && input.b
		}, "__tests__/template.marko", "1:2", {
			input_a: ["input.a", "1:20"],
			input_b: ["input.b", "1:20"]
		}) || $fg__input_b && _patch_write($scope2_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope2_reason, 2));
	}, $scope0_id) };
	let tab = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(14 | _updates_from($scope0_reason, 1) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			PlainChild.content({
				a: tab,
				b: input.x
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_x#4");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_x && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_x#4", "input_x");
	_patch_let($scope0_id, "__tests__/template.marko/fill/tab#2", tab);
	_scope($scope0_id, {
		input_x: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.x,
		tab
	}, "__tests__/template.marko", 0, {
		input_x: ["input.x"],
		tab: "4:6"
	}) || $fg__input_x && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 1));
}, 1);
