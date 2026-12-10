// tags/pick.marko
const $template = "<button>pick</button>";
const $setup = [[]];
_shells({ b: "b; ;<button>pick</button>" });
var pick_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onPick = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button>pick</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_onPick);
	_scope($scope0_id, { d: input.onPick }) || $fg__input_onPick && _patch_write($scope0_id, "xd", input.onPick, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a;D l%;<output> </output><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let picked = "-";
	_html(`<output>${_text_mark($scope0_id, "a", picked, 1, 0, 0)}</output>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(($scope0_page ? _updates_from($scope0_reason, 0) : 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			pick_default({ onPick: _resume_scoped(function() {
				picked = input.a + input.b;
			}, "a0", $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_scope($scope0_id, {
		f: input.a,
		g: input.b
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 3)));
}, 1);
