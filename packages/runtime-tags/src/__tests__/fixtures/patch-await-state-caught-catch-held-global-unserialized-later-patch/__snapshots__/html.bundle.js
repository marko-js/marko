// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a8",
	"a3"
]], ["a4"]];
_shells({
	a7: "a7;D%c%;<b><!>:<!></b>",
	a3: [[[["Pa", "a7"], "a1"]]],
	a8: "a8;D ;<p> </p>",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "a2", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", p, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", $global$1.label, 1, 4, 0)}:${_text_mark($scope3_id, "b", x, 2)}</b>`);
			_fill_global_subscribe("a0", $scope3_id);
			_scope($scope3_id, {});
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a1", 0);
		_resume_branch($scope2_id);
	}, 0, "a3");
	_script($scope0_id, "a4");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a5", p);
	_patch_let($scope0_id, "a6", resolve);
	_scope($scope0_id, {
		h: p,
		i: resolve,
		k: $p__closures,
		j: $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	});
}, 1);
