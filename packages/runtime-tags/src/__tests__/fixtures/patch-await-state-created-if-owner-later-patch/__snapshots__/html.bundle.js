// template.marko
_shells({
	a3: "a3;D%c%;<b><!>:<!></b>",
	a: "a !a4; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a2: [[[["Pa", "a3"], "a7"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__l__closures = /* @__PURE__ */ new Set();
			const l = input.label + "!";
			_await($scope1_id, "a", p, (x) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", l, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope2_id, "b", x, 2)}</b>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 2) && $if_content__l__closures, _scope($scope2_id, {}), $cg__input_label && "a0");
			}, 1, 1);
			$cg__input_label && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				m: _write_if($scope0_reason, 2) && (_unfilled_if($scope0_reason, 2) || _unfilled_if($scope0_reason, 1)) && $if_content__l__closures
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_script($scope0_id, "a4");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a1", "h");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a5", p);
	_patch_let($scope0_id, "a6", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		i: $wi__input_show && p,
		j: resolve
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2));
}, 1);
