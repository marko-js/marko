// tags/counter.marko
const $template = "<button class=set>Set</button><output> </output>";
const $walks = " bD l";
const $setup = [[], ["b1"]];
_shells({ b: "b !b1; bD ;<button class=set>Set</button><output> </output>" });
var counter_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let quantity = input.initial;
	_html(`<button class=set>Set</button>${_el_mark($scope0_id, "a")}<output>${_text_mark($scope0_id, "b", quantity, 1, _client_guard($scope0_reason, 0) << 1, 0)}</output>`);
	_script($scope0_id, "b1");
	const $fieldChange = _resume_scoped((_new_quantity) => quantity = _new_quantity, "b0", $scope0_id) || void 0;
	_filled_guard($scope0_reason, 0) && _patch_bind($scope0_id, "wh", $fieldChange, 0, 0);
	_scope($scope0_id, { h: $fieldChange });
});

// template.marko
_shells({
	a: "a !a0; b%;<button class=reset>Reset</button><!><!>",
	a2: [[
		["a4"],
		[],
		["a>", $setup],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks, $walks)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_quantity = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let quantity = 1;
	_html(`<button class=reset>Reset</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			counter_default({ initial: input.quantity });
			_patch_child_end();
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			counter_default({ initial: quantity });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_script($scope0_id, "a0");
	$fg__input_quantity && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", "f");
	_patch_let($scope0_id, "a1", quantity);
	_scope($scope0_id, {
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.quantity,
		g: $wi__input_show && quantity
	}) || $fg__input_quantity && $ui__input_show && _patch_write($scope0_id, "xf", input.quantity, !_server_guard($scope0_reason, 1));
}, 1);
