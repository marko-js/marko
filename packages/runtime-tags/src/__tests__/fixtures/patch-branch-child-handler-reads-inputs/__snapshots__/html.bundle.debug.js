// tags/pick.marko
const $template$1 = "<button>pick</button>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/pick.marko": "__tests__/tags/pick.marko; ;<button>pick</button>" });
var pick_default = _template("__tests__/tags/pick.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onPick = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button>pick</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/pick.marko/effect/input_onPick#0", 1, $fg__input_onPick);
	_scope($scope0_id, { input_onPick: input.onPick }, "__tests__/tags/pick.marko", 0, { input_onPick: ["input.onPick"] }) || $fg__input_onPick && _patch_write($scope0_id, "PatchMarkedWrite:input_onPick", input.onPick, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<output> </output><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;D l%;<output> </output><!><!>",
	"__tests__/template.marko/shell#1": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let picked = "-";
	_html(`<output>${_text_mark($scope0_id, "#text/0", picked, 1, 0, 0)}</output>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(($scope0_page ? _updates_from($scope0_reason, 0) : 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			pick_default({ onPick: _resume_scoped(function() {
				picked = input.a + input.b;
			}, "__tests__/template.marko/fn/$onPick#0", $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 1);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: input.b
	}, "__tests__/template.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 3)));
}, 1);
