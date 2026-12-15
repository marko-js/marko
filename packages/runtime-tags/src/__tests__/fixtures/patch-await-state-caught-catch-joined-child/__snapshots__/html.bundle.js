// tags/joined.marko
const $template = "<i><!>:<!></i>";
const $walks = "D%c%l";
const $setup$1 = [[]];
_shells({ b: "b;D%c%;<i><!>:<!></i>" });
var joined_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $wg__input_x = _write_guard($scope0_reason, 3), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2), $cg__input_a = _client_guard($scope0_reason, 1), $cg__input_b = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "a", input.a + input.b, $wg__input_a__OR__input_b, $scope0_reason, 0)}:${_text_mark($scope0_id, "b", input.x, $wg__input_x * 2, $scope0_reason, 3)}</i>`);
	_script($scope0_id, "b0", $wg__input_a__OR__input_b || $wg__input_x, ($fg__input_a || $fg__input_b) && ($cg__input_a || $cg__input_b ? 2 : 1), (($fg__input_a ? " e" : "") + ($fg__input_b ? " f" : "")).slice(1), (!$cg__input_a || !$cg__input_b) && "b1", $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.a,
		f: input.b
	}) || ($fg__input_a && _patch_write($scope0_id, "xe", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "xf", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Tc",
	"a12",
	"a6"
]], ["a7"]];
_shells({
	a12: "a12;D ;<p> </p>",
	a13: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	a6: [[[["Pa", "a13"], "a2"]]],
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_same = _client_guard($scope0_reason, 4), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 5), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_same__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope3_id, "a3");
		_unfilled_if($scope0_reason, 5) && $cg__input_fail && _patch_subscribe($scope3_id, "a4");
		_patch_render($scope3_id, "a5", ((_filled_guard($scope0_reason, 3) ? " ^g" : "") + (_filled_guard($scope0_reason, 5) ? " ^i" : "")).slice(1), $scope0_reason, 1);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			Cl: $wi__input_label && 1
		}), $cg__input_label && "a3", $wg__input_label__OR__input_fail), $cg__input_fail && "a4", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			_set_scope_reason(128 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 3) << 3 | _updates_from($scope0_reason, 4) << 5));
			const $childScope = _peek_scope_id($scope2_id, "a", 0);
			joined_default({
				a: input.label,
				b: input.same,
				x
			});
			_patch_child_end();
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a1", $cg__input_same);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_same__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, { a: _existing_scope($childScope) }), $cg__input_label && "a0", 0), $cg__input_same && "a1", 0);
			_resume_branch($scope2_id);
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2", 0);
		_resume_branch($scope1_id);
	}, 0, "a6");
	_script($scope0_id, "a7");
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "a10", p);
	_patch_let($scope0_id, "a11", resolve);
	_scope($scope0_id, {
		g: input.label,
		h: input.same,
		i: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		j: p,
		k: resolve,
		l: $wi__input_label && $input_label__closures,
		m: _write_if($scope0_reason, 4) && $input_same__closures,
		o: $p__closures,
		n: _write_if($scope0_reason, 5) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a8", "g"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xh", input.same, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a9", "h"), _filled_guard($scope0_reason, 5) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xi", input.fail, !_server_guard($scope0_reason, 5)));
}, 1);
