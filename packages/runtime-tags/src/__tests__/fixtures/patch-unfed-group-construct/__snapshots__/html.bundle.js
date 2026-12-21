// tags/kid.marko
const $template = "<div> </div><!><button>t</button>";
const $walks = "D l%b b";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0;D l%b ;<div> </div><!><button>t</button>" });
var kid_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_b = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let on = false;
	_html(`<div>${_text_mark($scope0_id, "a", input.a, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</div>`);
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button>t</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b0");
	$fg__input_b && _patch_render($scope0_id, "b2", "g");
	_patch_let($scope0_id, "b1", on);
	_scope($scope0_id, {
		g: input.b,
		h: on
	}) || $fg__input_b && _patch_write($scope0_id, "xg", input.b, !_server_guard($scope0_reason, 1));
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			kid_default({
				a: input.a,
				b: "const"
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a0"], $scope0_reason, 0);
	$fg__input_a && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.a }) || $fg__input_a && $ui__input_show && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 1));
}, 1);
