// template.marko
_shells({
	a4: "a4 !a0; D%c%;<button class=inc><!>:<!></button>",
	a: "a !a5; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a3: [[[["Pa", "a4"], "a9"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_label = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", p, (x) => {
				const $scope2_id = _scope_id();
				let q = input.label;
				_html(`<button class=inc>${_text_mark($scope2_id, "b", q)}:${_text_mark($scope2_id, "c", x, 2)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
				_filled_guard($scope0_reason, 3) && _patch_let($scope2_id, "a2", q);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, { f: q }), $cg__input_label && "a1");
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a3"], $scope0_reason, 2);
	_script($scope0_id, "a5");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a7", p);
	_patch_let($scope0_id, "a8", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		i: $wi__input_show && p,
		j: resolve,
		k: _write_if($scope0_reason, 3) && ($ui__input_label || $ui__input_show) && $input_label__closures
	}) || _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "a6", "h");
}, 1);
