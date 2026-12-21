// tags/later.marko
const $template$1 = "<button> </button>";
const $walks = " D l";
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $setup$2 = [[], ["c1"]];
_shells({ c: "c !c1; D ;<button> </button>" });
var later_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	_html(`<button>${_text_mark($scope0_id, "b", seen(`later ${n}`))}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_script($scope0_id, "c1");
	_patch_let($scope0_id, "c2", n);
	_scope($scope0_id, { c: n });
});

// tags/boundary.marko
const $template = "<!><!><!>";
const $setup$1 = [[[
	"Ta",
	"b2",
	"b1"
]]];
_shells({
	b1: "b1",
	b2: "b2;b%;<!><!><!>",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var boundary_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_content__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b0", $cg__input_content);
		$wi__input_content && _subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_content && "b0", $wg__input_content);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</p>`);
		_scope($scope2_id, {});
	}, 0, "b1", "b2");
	_scope($scope0_id, { e: $wi__input_content && _unfilled_if($scope0_reason, 0) && $input_content__closures });
});

// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Tc",
	"a10",
	"",
	"a8"
]], ["a0"]];
_shells({
	a12: "a12;D l%;<div id=second> </div><!><!>",
	a11: "a11;D l%;<div id=first> </div><!><!>",
	a1: [[[["Pa", "a11"], ["Pb", "a12"]]], ";b%b%;<!><!><!><!>"],
	a10: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("b%c")};${/*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template)}`],
	a: [$setup, "; D l%;<button> </button><!><!>"],
	a13: "a13 !;b%;<!><!><!>",
	a15: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template$1}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_msg = _write_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 4), $cg__input_promise = _client_guard($scope0_reason, 2), $cg__input_promise2 = _client_guard($scope0_reason, 5), $wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 4);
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
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
		boundary_default({ content: _content("a1", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.promise, () => {
				const $scope3_id = _scope_id();
				_html(`<div id=first>${_text_mark($scope3_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)}</div>`);
				_if(() => {
					if (input.show) {
						const $scope6_id = _scope_id();
						let open = true;
						_if(() => {
							{
								const $scope7_id = _scope_id();
								_html(`<p>${_escape(boom("first"))}</p>`);
								_scope($scope7_id, {});
								return 0;
							}
						}, $scope6_id, "a", 1, 1, 0, 0, 1);
						_patch_let($scope6_id, "a14", open);
						_scope($scope6_id, {});
						return 0;
					}
				}, $scope3_id, "b", 1, $wg__input_show, 1, 0, 0, ["a13"], $scope0_reason, 4);
				$cg__input_msg && _patch_render($scope3_id, "a4");
				$cg__input_show && _patch_render($scope3_id, "a5");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope3_id, {}), $cg__input_msg && "a4", $wg__input_msg || $wg__input_show), $cg__input_show && "a5", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope3_id);
			}, 1, 0, 0, $scope0_reason, 2);
			_await($scope2_id, "b", input.promise2, () => {
				const $scope4_id = _scope_id();
				_html(`<div id=second>${_text_mark($scope4_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)}</div>`);
				_if(() => {
					if (input.show) {
						const $scope8_id = _scope_id();
						const $childScope = _peek_scope_id($scope8_id, "a", 0);
						later_default({});
						_patch_child_end();
						_scope($scope8_id, { a: _existing_scope($childScope) });
						return 0;
					}
				}, $scope4_id, "b", 1, $wg__input_show, 1, 0, 0, ["a15"], $scope0_reason, 4);
				$cg__input_msg && _patch_render($scope4_id, "a6");
				$cg__input_show && _patch_render($scope4_id, "a7");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope4_id, {
					Cl: $wi__input_msg && 1,
					Cm: $wi__input_show && 1
				}), $cg__input_msg && "a6", $wg__input_msg || $wg__input_show), $cg__input_show && "a7", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope4_id);
			}, 1, 0, 0, $scope0_reason, 5);
			$cg__input_promise && _patch_render($scope2_id, "a2");
			$cg__input_promise2 && _patch_render($scope2_id, "a3");
			$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 5) && $input_promise2__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_promise && "a2", 0), $cg__input_promise2 && "a3", 0);
			$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _resume_branch($scope2_id);
		}, $scope1_id, 0) });
		_patch_child_end();
		_html("</section>");
		_scope($scope1_id, {
			_: $wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _scope_with_id($scope0_id),
			a: _existing_scope($childScope2)
		});
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a8");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a9", count);
	_scope($scope0_id, {
		j: count,
		l: $wi__input_msg && $input_msg__closures,
		m: $wi__input_show && $input_show__closures,
		k: _write_if($scope0_reason, 2) && $input_promise__closures,
		n: _write_if($scope0_reason, 5) && $input_promise2__closures
	});
}, 1);
