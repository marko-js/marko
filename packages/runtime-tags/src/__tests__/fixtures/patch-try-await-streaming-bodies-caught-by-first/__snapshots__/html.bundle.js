// tags/later.marko
const $template = "<button> </button>";
const $walks = " D l";
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1; D ;<button> </button>" });
var later_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	_html(`<button>${_text_mark($scope0_id, "b", seen(`later ${n}`))}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_script($scope0_id, "b1");
	_patch_let($scope0_id, "b2", n);
	_scope($scope0_id, { c: n });
});

// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Tc",
	"a6",
	"",
	"a14"
]], ["a15"]];
_shells({
	a2: "a2",
	a3: "a3;D l%;<div id=second> </div><!><!>",
	a4: "a4;D l%;<div id=first> </div><!><!>",
	a5: [[[["Pa", "a4"], ["Pb", "a3"]]], ";b%b%;<!><!><!><!>"],
	a6: [[[[
		"Ta",
		"a5",
		"a2"
	]]], ";D%;<section><!></section>"],
	a: [$setup, "; D l%;<button> </button><!><!>"],
	a1: "a1 !;b%;<!><!><!>",
	a7: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_msg = _write_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 4), $wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $input_promise2__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.promise, () => {
				const $scope3_id = _scope_id();
				_html(`<div id=first>${_text_mark($scope3_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)}</div>`);
				_if(() => {
					if (input.show) {
						const $scope7_id = _scope_id();
						let open = true;
						_if(() => {
							{
								const $scope8_id = _scope_id();
								_html(`<p>${_escape(boom("first"))}</p>`);
								_scope($scope8_id, {});
								return 0;
							}
						}, $scope7_id, "a", 1, 1, 0, 0, 1);
						_patch_let($scope7_id, "a0", open);
						_scope($scope7_id, {});
						return 0;
					}
				}, $scope3_id, "b", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 4);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a8", $cg__input_msg);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "a9", $cg__input_show);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope3_id, {}), $cg__input_msg && "a8", $wg__input_msg || $wg__input_show), $cg__input_show && "a9", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope3_id);
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_await($scope2_id, "b", input.promise2, () => {
				const $scope4_id = _scope_id();
				_html(`<div id=second>${_text_mark($scope4_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)}</div>`);
				_if(() => {
					if (input.show) {
						const $scope9_id = _scope_id();
						const $childScope = _peek_scope_id($scope9_id, "a", 0);
						later_default({});
						_patch_child_end();
						_scope($scope9_id, { a: _existing_scope($childScope) });
						return 0;
					}
				}, $scope4_id, "b", 1, $wg__input_show, 1, 0, 0, ["a7"], $scope0_reason, 4);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "a10", $cg__input_msg);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope4_id, "a11", $cg__input_show);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope4_id, {
					Cl: $wi__input_msg && 1,
					Cm: $wi__input_show && 1
				}), $cg__input_msg && "a10", $wg__input_msg || $wg__input_show), $cg__input_show && "a11", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope4_id);
			}, 1, 0, 1, 0, $scope0_reason, 5);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a12", 1);
			_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "a13", 1);
			$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 5) && $input_promise2__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 2) && "a12", 0), _client_guard($scope0_reason, 5) && "a13", 0);
			$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope6_id = _scope_id();
			_html(`<p>${_text_mark($scope6_id, "a", err.message, 1, 4, 0)}</p>`);
			_scope($scope6_id, {});
		}, 0, "a2", "a5");
		_html("</section>");
		$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a14");
	_script($scope0_id, "a15");
	_patch_let($scope0_id, "a16", count);
	_scope($scope0_id, {
		j: count,
		l: $wi__input_msg && _unfilled_if($scope0_reason, 3) && $input_msg__closures,
		m: $wi__input_show && _unfilled_if($scope0_reason, 4) && $input_show__closures,
		k: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_promise__closures,
		n: _write_if($scope0_reason, 5) && _unfilled_if($scope0_reason, 5) && $input_promise2__closures
	});
}, 1);
