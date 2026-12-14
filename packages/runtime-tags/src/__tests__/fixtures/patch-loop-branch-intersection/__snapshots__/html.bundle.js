// template.marko
_shells({
	a: "a !a6;D%b ;<main><!><button>+</button></main>",
	a4: "a4;b%;<!><!><!>",
	a3: "a3 a2;D ;<p> </p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_suffix = _client_guard($scope0_reason, 2), $cg__input_flag = _client_guard($scope0_reason, 1), $ui__input_items = _unfilled_if($scope0_reason, 0), $sg__input_suffix = _server_guard($scope0_reason, 2), $cg__input_items = _client_guard($scope0_reason, 0), $fg__input_flag = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_suffix__closures;
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		$input_suffix__closures ||= /* @__PURE__ */ new Set();
		_if(() => {
			if (input.flag) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", item + ":" + input.suffix + "@0")}</p>`);
				_unfilled_if($scope0_reason, 2) && ($cg__input_suffix || $cg__input_items || $cg__input_flag) && _patch_subscribe($scope2_id, "a0");
				_patch_render($scope2_id, "a1", _filled_guard($scope0_reason, 2) && "^^g");
				_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_suffix__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_suffix && "a0"), "a2");
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a3"], $scope0_reason, 1);
		$cg__input_flag && _patch_render($scope1_id, "a5");
		_scope($scope1_id, {
			M: item,
			_: _scope_with_id($scope0_id)
		});
	}, (item) => item, $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a6");
	$fg__input_flag && $cg__input_items && _patch_render($scope0_id, "a5", "f");
	_patch_let($scope0_id, "a8", count);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.flag,
		g: (!$sg__input_suffix || $ui__input_items || $input_suffix__closures) && input.suffix,
		h: count,
		j: _write_if($scope0_reason, 2) && $input_suffix__closures,
		k: $count__closures
	}) || ($fg__input_flag && $ui__input_items && _patch_write($scope0_id, "xf", input.flag, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && (!$sg__input_suffix || $ui__input_items || $input_suffix__closures) && _patch_write($scope0_id, "xg", input.suffix, !$sg__input_suffix) && ($cg__input_items || $cg__input_flag) && _patch_subscribers($scope0_id, "a7", "g"));
}, 1);
