// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a16",
	"a10"
]], ["a11"]];
_shells({
	a16: "a16;D ;<p> </p>",
	a17: "a17 !a1; D%c%;<i><!>:<!></i>",
	a10: [[[["Pa", "a17"], "a6"]]],
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_same = _client_guard($scope0_reason, 4), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 5), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_same__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope3_id, "a7");
		_unfilled_if($scope0_reason, 5) && $cg__input_fail && _patch_subscribe($scope3_id, "a8");
		_patch_render($scope3_id, "a9", ((_filled_guard($scope0_reason, 3) ? " ^g" : "") + (_filled_guard($scope0_reason, 5) ? " ^i" : "")).slice(1), $scope0_reason, 1);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			Cl: $wi__input_label && 1
		}), $cg__input_label && "a7", $wg__input_label__OR__input_fail), $cg__input_fail && "a8", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			let draft = input.label + input.same + "^";
			_html(`<i>${_text_mark($scope2_id, "b", draft)}:${_text_mark($scope2_id, "c", x, 2)}</i>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "a0");
			_script($scope2_id, "a1");
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a2");
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a3");
			_patch_render($scope2_id, "a4", ((_filled_guard($scope0_reason, 3) ? " ^^g" : "") + (_filled_guard($scope0_reason, 4) ? " ^^h" : "")).slice(1), $scope0_reason, 0);
			_filled_guard($scope0_reason, 0) && _patch_let($scope2_id, "a5", draft);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_same__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, { h: draft }), $cg__input_label && "a2"), $cg__input_same && "a3");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a6", 0);
		_resume_branch($scope1_id);
	}, 0, "a10");
	_script($scope0_id, "a11");
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "a14", p);
	_patch_let($scope0_id, "a15", resolve);
	_scope($scope0_id, {
		g: input.label,
		h: input.same,
		i: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		j: p,
		k: resolve,
		l: $wi__input_label && $input_label__closures,
		m: _write_if($scope0_reason, 4) && $input_same__closures,
		o: $p__closures,
		n: _write_if($scope0_reason, 5) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a12", "g"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xh", input.same, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a13", "h"), _filled_guard($scope0_reason, 5) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xi", input.fail, !_server_guard($scope0_reason, 5)));
}, 1);
