// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a8",
	"a10"
]], ["a16"]];
_shells({
	a8: "a8;D ;<p> </p>",
	a9: "a9;b%;<!><!><!>",
	a10: [[[["Pa", "a9"], "a12"]]],
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a7: "a7 a6 a22!a2; D%c%;<i><!>:<!></i>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 2), $wg__input_fail__OR__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $n__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	let n = 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.fail ? boom("x") : input.label, $wg__input_fail__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope4_id, "a13");
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope4_id, "a14");
		_patch_render($scope4_id, "a15", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + (_filled_guard($scope0_reason, 3) ? " ^h" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Cl: $wi__input_fail && 1,
			Cm: $wi__input_label && 1
		}), $cg__input_fail && "a13", $wg__input_fail__OR__input_label), $cg__input_label && "a14", $wg__input_fail__OR__input_label);
		$wg__input_fail__OR__input_label || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.fail) {
					const $scope3_id = _scope_id();
					let draft = input.label;
					_html(`<i>${_text_mark($scope3_id, "b", draft)}:${_text_mark($scope3_id, "c", x, 2)}</i>${_el_mark($scope3_id, "a")}`);
					_script($scope3_id, "a1");
					_script($scope3_id, "a2");
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a3");
					_patch_render($scope3_id, "a4", _filled_guard($scope0_reason, 3) && "^^^h");
					const $draftChange = _resume_scoped(function(v) {
						n++;
					}, "a0", $scope3_id) || void 0;
					_patch_let($scope3_id, "a5", draft, $draftChange, $scope0_reason, 3);
					_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {
						e: draft,
						_: _scope_with_id($scope2_id),
						f: $draftChange
					}), $cg__input_label && "a3"), "a6");
					return 0;
				}
			}, $scope2_id, "a", 1, $wg__input_fail, 1, 0, 0, ["a7"], $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a11", $cg__input_fail);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { c: $wi__input_fail && x }), $cg__input_fail && "a11", $wg__input_fail);
			$wg__input_fail || _resume_branch($scope2_id);
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a12", 0);
		_resume_branch($scope1_id);
	}, 0, "a10");
	_script($scope0_id, "a16");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a19", p);
	_patch_let($scope0_id, "a20", resolve);
	_patch_let($scope0_id, "a21", n);
	_scope($scope0_id, {
		g: input.fail,
		h: input.label,
		i: p,
		j: resolve,
		k: n,
		m: $wi__input_label && $input_label__closures,
		o: $n__closures,
		l: $wi__input_fail && $input_fail__closures,
		n: $p__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.fail, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a17", "g"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a18", "h"));
}, 1);
