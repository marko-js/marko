// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a10",
	"a7"
]]];
_shells({
	a10: "a10;D ;<p> </p>",
	a11: "a11 !a0; D%c%;<button class=inc><!>:<!></button>",
	a7: [[[["Pa", "a11"], "a3"]]],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 3), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.fail ? boom(input.label) : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope3_id, "a4");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope3_id, "a5");
		_patch_render($scope3_id, "a6", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + (_filled_guard($scope0_reason, 3) ? " ^f" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Ch: $wi__input_label && 1
		}), $cg__input_label && "a4", $wg__input_label__OR__input_fail), $cg__input_fail && "a5", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			let q = input.label;
			_html(`<button class=inc>${_text_mark($scope2_id, "b", q)}:${_text_mark($scope2_id, "c", x, 2)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "a0");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
			_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "a2", q);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { f: q }), $cg__input_label && "a1");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a3", 0);
		_resume_branch($scope1_id);
	}, 0, "a7");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a9", p);
	_scope($scope0_id, {
		e: input.label,
		f: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		g: p,
		h: $wi__input_label && $input_label__closures,
		j: $p__closures,
		i: _write_if($scope0_reason, 3) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a8", "e"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.fail, !_server_guard($scope0_reason, 3)));
}, 1);
