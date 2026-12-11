// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Td",
	"a5",
	"a7"
]], ["a12"]];
_shells({
	a4: "a4 a0;D%c%;<i><!>:<!></i>",
	a5: "a5;D ;<p> </p>",
	a6: "a6;D%c%;<b><!>:<!></b>",
	a7: [[[["Pa", "a6"], "a10"]]],
	a8: [[[[
		"Pa",
		"a4",
		"1"
	]]], ";b%;<!><!><!>"],
	a: [$setup, "; b b%b%;<button class=open>pend</button><button class=settle>settle</button><!><!><!>"],
	a3: [[[["Pa", "a8"], "a16"]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 4), $wg__input_fail = _write_guard($scope0_reason, 4), $wi__input_label = _write_if($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", p, (x) => {
				const $scope2_id = _scope_id();
				const $await_content__x__closures = /* @__PURE__ */ new Set();
				let q = input.label;
				_await($scope2_id, "a", q, (y) => {
					const $scope6_id = _scope_id();
					_html(`<i>${_text_mark($scope6_id, "a", y)}:${_text_mark($scope6_id, "b", x, 2)}</i>`);
					_subscribe($await_content__x__closures, _scope($scope6_id, {}), "a0");
				}, 1, 1, 0, 0, 0, 0, 1);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
				_filled_guard($scope0_reason, 3) && _patch_let($scope2_id, "a2", q);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, { p: $await_content__x__closures }), $cg__input_label && "a1", 0);
				_resume_branch($scope2_id);
			}, 1, 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a3"], $scope0_reason, 2);
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html(`<p>${_text_mark($scope5_id, "a", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 4)}</p>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope5_id, "a11", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_fail__closures, _scope($scope5_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "a11", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope5_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "a", p, (z) => {
			const $scope4_id = _scope_id();
			let m = input.label;
			_html(`<b>${_text_mark($scope4_id, "a", m, 1, $cg__input_label << 1, 0)}:${_text_mark($scope4_id, "b", z, 2)}</b>`);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "a9", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope4_id, { Cm: $wi__input_label && 1 }), $cg__input_label && "a9");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }), "a10", 0);
		_resume_branch($scope3_id);
	}, 0, "a7");
	_script($scope0_id, "a12");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a14", p);
	_patch_let($scope0_id, "a15", resolve);
	_scope($scope0_id, {
		i: input.label,
		k: p,
		l: resolve,
		m: $wi__input_label && $input_label__closures,
		o: $p__closures,
		n: $wi__input_fail && _unfilled_if($scope0_reason, 4) && $input_fail__closures
	}) || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xi", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a13", "i");
}, 1);
