// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a11",
	"a6"
]], ["a7"]];
_shells({
	a11: "a11;D ;<p> </p>",
	a12: "a12;D%c%;<b><!>:<!></b>",
	a6: [[[["Pa", "a12"], "a2"]]],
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
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope3_id, "a3");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope3_id, "a4");
		_patch_render($scope3_id, "a5", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + (_filled_guard($scope0_reason, 3) ? " ^h" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Ck: $wi__input_label && 1
		}), $cg__input_label && "a3", $wg__input_label__OR__input_fail), $cg__input_fail && "a4", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}:${_text_mark($scope2_id, "b", x, 2)}</b>`);
			_script($scope2_id, "a0", 1, _filled_guard($scope0_reason, 2));
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a1");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0);
		_resume_branch($scope1_id);
	}, 0, "a6");
	_script($scope0_id, "a7");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a9", p);
	_patch_let($scope0_id, "a10", resolve);
	_scope($scope0_id, {
		g: input.label,
		h: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		i: p,
		j: resolve,
		k: $wi__input_label && $input_label__closures,
		m: $p__closures,
		l: _write_if($scope0_reason, 3) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a8", "g"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.fail, !_server_guard($scope0_reason, 3)));
}, 1);
