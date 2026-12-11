// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Td",
	"a18",
	"a9"
]], ["a10"]];
_shells({
	a2: "a2",
	a16: "a16;D%c%;<b><!>:<!></b>",
	a17: "a17;D ;<u> </u>",
	a18: "a18;D ;<p> </p>",
	a19: [[[
		[
			"Tc",
			"a17",
			"a2"
		],
		["Pd", "a16"],
		"a6"
	]], ";D%c%l%b%;<i><!>:<!></i><!><!><!>"],
	a9: [[[["Pa", "a19"], "a7"]]],
	a: [$setup, "; b b b%;<button class=open>pend</button><button class=settle>settle</button><button class=settle2>settle inner</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $sg__input_label = _server_guard($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 0), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $p2__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let p2 = input.promise;
	let resolve = void 0;
	let resolve2 = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}<button${_attr("disabled", true)} class=settle2>settle inner</button>${_el_mark($scope0_id, "c")}`);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a8", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope3_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "a8", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", p, (x) => {
			const $scope2_id = _scope_id();
			const $await_content__v__closures = /* @__PURE__ */ new Set();
			const v = input.label + "?";
			_filled_guard($scope0_reason, 1) && _patch_write($scope2_id, "xg", v, !$sg__input_label);
			_html(`<i>${_text_mark($scope2_id, "a", v, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope2_id, "b", x, 2)}</i>`);
			_try($scope2_id, "c", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html(`<u>${_text_mark($scope4_id, "a", v, $wg__input_label, $scope0_reason, 1)}</u>`);
				_script($scope4_id, "a0", $wg__input_label, _filled_guard($scope0_reason, 1));
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "a1", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__v__closures, _scope($scope4_id, { _: _scope_with_id($scope2_id) }), $cg__input_label && "a1", $wg__input_label);
				$wg__input_label || _resume_branch($scope4_id);
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("caught");
			}, 0, "a2");
			_await($scope2_id, "d", p2, (y) => {
				const $scope5_id = _scope_id();
				_html(`<b>${_text_mark($scope5_id, "a", v, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope5_id, "b", y, 2)}</b>`);
				_script($scope5_id, "a3", 1, _filled_guard($scope0_reason, 1));
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope5_id, "a4", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__v__closures, _scope($scope5_id, { Cr: $wi__input_label && 1 }), $cg__input_label && "a4");
			}, 1, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a5", $cg__input_label);
			_subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
				g: v,
				r: $wi__input_label && $await_content__v__closures
			}), $cg__input_label && "a5"), "a6");
		}, 1, 1);
		_subscribe($p2__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a7", 0);
		_resume_branch($scope1_id);
	}, 0, "a9");
	_script($scope0_id, "a10");
	$fg__input_promise && _patch_let($scope0_id, "a12", p);
	$fg__input_promise && _patch_let($scope0_id, "a13", p2);
	_patch_let($scope0_id, "a14", resolve);
	_patch_let($scope0_id, "a15", resolve2);
	_scope($scope0_id, {
		h: input.label,
		j: p,
		k: p2,
		l: resolve,
		m: resolve2,
		n: $wi__input_label && $input_label__closures,
		q: $p__closures,
		p: $p2__closures,
		o: $wi__input_fail && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "a11", "h");
}, 1);
