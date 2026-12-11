// template.marko
function boom(msg) {
	throw new Error(msg);
}
_shells({
	a7: "a7;D%c%;<b><!>:<!></b>",
	a4: [[[["Pa", "a7"], "a2"]]],
	a8: "a8;D ;<p> </p>",
	a: "a !a9; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	a6: [[[[
		"Ta",
		"a8",
		"a4"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 4), $wg__input_fail = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_fail = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_label = _server_guard($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $if_content__l__closures = /* @__PURE__ */ new Set();
			const l = input.label + "!";
			_filled_guard($scope0_reason, 3) && _patch_write($scope1_id, "xb", l, !$sg__input_label) && _patch_subscribers($scope1_id, "a0", "b");
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 4)}</p>`);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a3", $cg__input_fail);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_fail__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) }), $cg__input_fail && "a3", $wg__input_fail);
				$wg__input_fail || _resume_branch($scope2_id);
			}, void 0, (err) => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", p, (x) => {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "a", l, _write_guard($scope0_reason, 3), $scope0_reason, 3)}:${_text_mark($scope4_id, "b", x, 2)}</b>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "a1", $cg__input_label);
					_subscribe(_unfilled_if($scope0_reason, 3) && $if_content__l__closures, _scope($scope4_id, {}), $cg__input_label && "a1");
				}, 1, 1);
				_subscribe($p__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }), "a2", 0);
				_resume_branch($scope3_id);
			}, 0, "a4");
			$cg__input_label && _patch_render($scope1_id, "a5");
			_scope($scope1_id, {
				b: l,
				_: _scope_with_id($scope0_id),
				o: _write_if($scope0_reason, 3) && $if_content__l__closures
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a6"], $scope0_reason, 2);
	_script($scope0_id, "a9");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a5", "h");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a11", p);
	_patch_let($scope0_id, "a12", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.label,
		i: $wi__input_show && ($ui__input_show || $ui__input_fail) && input.fail,
		j: p,
		k: resolve,
		n: $p__closures,
		m: _write_if($scope0_reason, 4) && ($ui__input_fail || $ui__input_show) && $input_fail__closures
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xh", input.label, !$sg__input_label), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "xi", input.fail, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "a10", "i"));
}, 1);
