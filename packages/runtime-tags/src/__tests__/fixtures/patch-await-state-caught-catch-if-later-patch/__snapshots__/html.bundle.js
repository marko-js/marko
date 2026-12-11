// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a3",
	"a5"
]], ["a10"]];
_shells({
	a3: "a3;D ;<p> </p>",
	a4: "a4;D%c%;<b><!>:<!></b>",
	a5: "a5",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a2: [[[["Pa", "a4"], "a1"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 2), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 4), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope4_id, "a7");
		_unfilled_if($scope0_reason, 4) && $cg__input_fail && _patch_subscribe($scope4_id, "a8");
		_patch_render($scope4_id, "a9", ((_filled_guard($scope0_reason, 3) ? " ^h" : "") + (_filled_guard($scope0_reason, 4) ? " ^i" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Cm: $wi__input_label && 1
		}), $cg__input_label && "a7", $wg__input_label__OR__input_fail), $cg__input_fail && "a8", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope4_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", p, (x) => {
					const $scope3_id = _scope_id();
					_html(`<b>${_text_mark($scope3_id, "a", input.label, _write_guard($scope0_reason, 3), $scope0_reason, 3)}:${_text_mark($scope3_id, "b", x, 2)}</b>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a0", $cg__input_label);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {}), $cg__input_label && "a0");
				}, 1, 1);
				_subscribe($p__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a2"], $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a6", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a6", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, 0, "a5");
	_script($scope0_id, "a10");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a13", p);
	_patch_let($scope0_id, "a14", resolve);
	_scope($scope0_id, {
		g: input.show,
		h: input.label,
		i: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		j: p,
		k: resolve,
		m: $wi__input_label && $input_label__closures,
		o: $p__closures,
		l: _write_if($scope0_reason, 2) && $input_show__closures,
		n: _write_if($scope0_reason, 4) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.show, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a11", "g"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a12", "h"), _filled_guard($scope0_reason, 4) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xi", input.fail, !_server_guard($scope0_reason, 4)));
}, 1);
