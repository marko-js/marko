// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a10",
	"a5"
]], ["a6"]];
_shells({
	a9: "a9;D%c%;<b><!>:<!></b>",
	a5: [[[["Pb", "a9"], "a1"]]],
	a10: "a10;D ;<p> </p>",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_fail__OR__input_label = _unfilled_if($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail__OR__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom(input.label) : "ok", $wg__input_fail__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope1_id, "a2");
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope1_id, "a3");
		_patch_render($scope1_id, "a4", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + (_filled_guard($scope0_reason, 3) ? " ^h" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_fail && "a2", $wg__input_fail__OR__input_label), $cg__input_label && "a3", $wg__input_fail__OR__input_label);
		$wg__input_fail__OR__input_label || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		_html(`<i>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</i>`);
		_await($scope2_id, "b", p, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}:${_text_mark($scope3_id, "b", x, 2)}</b>`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {}), "a0");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			n: $wi__err_message && _unfilled_if($scope2_reason, 0) && $catch_content__err_message__closures
		}), "a1");
	}, 0, "a5");
	_script($scope0_id, "a6");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a7", p);
	_patch_let($scope0_id, "a8", resolve);
	_scope($scope0_id, {
		g: $wi__input_label && $ui__input_fail__OR__input_label && input.fail,
		h: $wi__input_fail && $ui__input_fail__OR__input_label && input.label,
		i: p,
		j: resolve,
		m: $p__closures,
		k: $wi__input_fail && $ui__input_fail__OR__input_label && $input_fail__closures,
		l: $wi__input_label && $ui__input_fail__OR__input_label && $input_label__closures
	}) || (_filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xg", input.fail, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 3)));
}, 1);
