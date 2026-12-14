// tags/child.marko
const $template = "<span> </span><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	b: "b;D l%;<span> </span><!><!>",
	b1: "b1;D ;<em> </em>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_v = _write_guard($scope0_reason, 0), $ui__input_v = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "a", input.v, $wg__input_v, $scope0_reason, 0)}</span>`);
	_if(() => {
		if (input.v) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", input.a, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, $wg__input_v, 1, 0, 0, ["b1"], $scope0_reason, 0);
	$fg__input_a && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b0", "f");
	_scope($scope0_id, { f: _write_if($scope0_reason, 0) && ($ui__input_v || _unfilled_if($scope0_reason, 1)) && input.a }) || $fg__input_a && $ui__input_v && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 1));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a4: [[
		[],
		["a0"],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}& D l`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<button> </button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = 1;
			let y = x;
			_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({
				v: y,
				a: input.a
			});
			_patch_child_end();
			_html(`<button>${_text_mark($scope1_id, "c", x + input.a)}</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a0");
			$cg__input_a && _patch_render($scope1_id, "a1");
			!$cg__input_a && _patch_render($scope1_id, "a2", _filled_guard($scope0_reason, 1) && "^e");
			_patch_let($scope1_id, "a3", x);
			_scope($scope1_id, {
				d: _write_if($scope0_reason, 1) && x,
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	$fg__input_a && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "e");
	_scope($scope0_id, { e: input.a }) || $fg__input_a && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 1));
}, 1);
