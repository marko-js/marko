// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a4",
	"a6"
]], ["a14"]];
_shells({
	a4: "a4;D ;<p> </p>",
	a5: "a5 !;b%;<!><!><!>",
	a6: [[[["Pa", "a5"], "a10"]]],
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a3: "a3 a19 a20!a1; D%c%;<i><!>:<!></i>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 3), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope4_id, "a11");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope4_id, "a12");
		_patch_render($scope4_id, "a13", ((_filled_guard($scope0_reason, 2) ? " ^g" : "") + (_filled_guard($scope0_reason, 3) ? " ^h" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Ck: $wi__input_label && 2,
			Cl: $wi__input_fail && 1
		}), $cg__input_label && "a11", $wg__input_label__OR__input_fail), $cg__input_fail && "a12", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			let draft = input.label;
			_if(() => {
				if (input.fail) {
					const $scope3_id = _scope_id();
					_html(`<i${_attr("title", input.label, $scope3_id, "a", $scope0_reason, 2)}>${_text_mark($scope3_id, "b", draft)}:${_text_mark($scope3_id, "c", x, 2)}</i>${_el_mark($scope3_id, "a")}`);
					_script($scope3_id, "a0");
					_script($scope3_id, "a1");
					_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a2", $cg__input_label);
					_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
						_: _scope_with_id($scope2_id),
						Ck: $wi__input_label && 1
					}), $cg__input_label && "a2");
					return 0;
				}
			}, $scope2_id, "a", 1, $wg__input_fail, 1, 0, 0, ["a3"], $scope0_reason, 3);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a7", $cg__input_label);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a8", $cg__input_fail);
			_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "a9", draft);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
				c: $wi__input_fail && x,
				d: draft
			}), $cg__input_label && "a7", $wg__input_fail), $cg__input_fail && "a8", $wg__input_fail);
			$wg__input_fail || _resume_branch($scope2_id);
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a10", 0);
		_resume_branch($scope1_id);
	}, 0, "a6");
	_script($scope0_id, "a14");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a17", p);
	_patch_let($scope0_id, "a18", resolve);
	_scope($scope0_id, {
		g: input.label,
		h: input.fail,
		i: p,
		j: resolve,
		k: $wi__input_label && $input_label__closures,
		l: $wi__input_fail && $input_fail__closures,
		m: $p__closures
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a15", "g"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xh", input.fail, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a16", "h"));
}, 1);
