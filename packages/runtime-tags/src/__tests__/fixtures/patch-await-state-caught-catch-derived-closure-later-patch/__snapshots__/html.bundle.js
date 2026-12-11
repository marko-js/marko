// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a10",
	"a4"
]], ["a5"]];
_shells({
	a9: "a9;D%c%;<b><!>:<!></b>",
	a10: "a10;D ;<p> </p>",
	a4: [[[["Pb", "a9"], "a2"]]],
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a3", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "a3", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 1);
		const $catch_content__v__closures = /* @__PURE__ */ new Set();
		const v = input.label + "?";
		_html(`<i>${_text_mark($scope1_id, "a", v, $wg__input_label, $scope0_reason, 1)}</i>`);
		_await($scope1_id, "b", p, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", v, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope3_id, "b", x, 2)}</b>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a0", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $catch_content__v__closures, _scope($scope3_id, {}), $cg__input_label && "a0");
		}, 1, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", $cg__input_label);
		_subscribe($p__closures, _subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			n: $wi__input_label && $ui__input_label && $catch_content__v__closures
		}), $cg__input_label && "a1", $wg__input_label), "a2", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "a4");
	_script($scope0_id, "a5");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a7", p);
	_patch_let($scope0_id, "a8", resolve);
	_scope($scope0_id, {
		g: input.label,
		i: p,
		j: resolve,
		k: $wi__input_label && $input_label__closures,
		m: $p__closures,
		l: $wi__input_fail && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a6", "g");
}, 1);
