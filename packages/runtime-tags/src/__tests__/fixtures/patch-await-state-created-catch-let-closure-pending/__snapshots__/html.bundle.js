// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a13",
	"a8"
]], ["a9"]];
_shells({
	a13: "a13;D ;<p> </p>",
	a14: "a14 !a0; D%c%c%;<button class=inc><!>:<!>:<!></button>",
	a8: [[[["Pa", "a14"], "a4"]]],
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
		_html(`<p>${_text_mark($scope3_id, "a", input.fail ? boom(input.label) : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope3_id, "a5");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope3_id, "a6");
		_patch_render($scope3_id, "a7", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + (_filled_guard($scope0_reason, 3) ? " ^h" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Ck: $wi__input_label && 1
		}), $cg__input_label && "a5", $wg__input_label__OR__input_fail), $cg__input_fail && "a6", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason(), $wi__err_message = _write_if($scope1_reason, 0);
		const $scope1_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			let q = input.label;
			_html(`<button class=inc>${_text_mark($scope2_id, "b", q)}:${_text_mark($scope2_id, "c", x, 2)}:${_text_mark($scope2_id, "d", err.message, 2, 4, 0)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "a0");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
			_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "a2", q);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__err_message__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { g: q }), $cg__input_label && "a1"), "a3");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			n: $wi__err_message && _unfilled_if($scope1_reason, 0) && $catch_content__err_message__closures
		}), "a4", 0);
		_resume_branch($scope1_id);
	}, 0, "a8");
	_script($scope0_id, "a9");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a11", p);
	_patch_let($scope0_id, "a12", resolve);
	_scope($scope0_id, {
		g: input.label,
		h: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		i: p,
		j: resolve,
		k: $wi__input_label && $input_label__closures,
		m: $p__closures,
		l: _write_if($scope0_reason, 3) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a10", "g"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.fail, !_server_guard($scope0_reason, 3)));
}, 1);
