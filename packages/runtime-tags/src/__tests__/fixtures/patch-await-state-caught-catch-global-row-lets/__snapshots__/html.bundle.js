// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a7",
	"a6"
]], ["a10"]];
_shells({
	a5: "a5;b%;<!><!><!>",
	a6: [[[["Pa", "a5"], "a8"]]],
	a7: "a7;D ;<p> </p>",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a4: "a4 a13!a2; D%c%;<b><!>:<!></b>"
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
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a9", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope1_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "a9", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "a", p, (x) => {
			const $scope3_id = _scope_id();
			_for_of([1, 2], (row) => {
				const $scope4_id = _scope_id();
				let draft = $global$1.label;
				_html(`<b${_attr("data-row", row, $scope4_id, "a", 0, 0)}>${_text_mark($scope4_id, "b", draft)}:${_text_mark($scope4_id, "c", x, 2)}</b>${_el_mark($scope4_id, "a")}`);
				_fill_global_subscribe("a0", $scope3_id);
				_script($scope4_id, "a1");
				_script($scope4_id, "a2");
				_patch_let($scope4_id, "a3", draft);
				_scope($scope4_id, {
					f: draft,
					_: _scope_with_id($scope3_id)
				});
			}, 0, $scope3_id, "a", 1, 1, 1, 0, 0, "a4", 0, 0);
			_scope($scope3_id, {});
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a8", 0);
		_resume_branch($scope2_id);
	}, 0, "a6");
	_script($scope0_id, "a10");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a11", p);
	_patch_let($scope0_id, "a12", resolve);
	_scope($scope0_id, {
		h: p,
		i: resolve,
		k: $p__closures,
		j: $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	});
}, 1);
