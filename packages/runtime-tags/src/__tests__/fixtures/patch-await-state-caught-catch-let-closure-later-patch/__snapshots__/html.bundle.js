// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a12",
	"a7"
]], ["a8"]];
_shells({
	a12: "a12;D ;<p> </p>",
	a13: "a13 !a0; D%c%lD ;<button class=edit><!>:<!></button><i> </i>",
	a7: [[[["Pa", "a13"], "a3"]]],
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 3), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope3_id, "a4");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope3_id, "a5");
		_patch_render($scope3_id, "a6", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + (_filled_guard($scope0_reason, 3) ? " ^h" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Ck: $wi__input_label && 1
		}), $cg__input_label && "a4", $wg__input_label__OR__input_fail), $cg__input_fail && "a5", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			let draft = input.label;
			_html(`<button class=edit>${_text_mark($scope2_id, "b", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope2_id, "c", x, 2)}</button>${_el_mark($scope2_id, "a")}<i>${_text_mark($scope2_id, "d", draft)}</i>`);
			_script($scope2_id, "a0");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
			_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "a2", draft);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { g: draft }), $cg__input_label && "a1");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a3", 0);
		_resume_branch($scope1_id);
	}, 0, "a7");
	_script($scope0_id, "a8");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a10", p);
	_patch_let($scope0_id, "a11", resolve);
	_scope($scope0_id, {
		g: input.label,
		h: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		i: p,
		j: resolve,
		k: $wi__input_label && $input_label__closures,
		m: $p__closures,
		l: _write_if($scope0_reason, 3) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a9", "g"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.fail, !_server_guard($scope0_reason, 3)));
}, 1);
