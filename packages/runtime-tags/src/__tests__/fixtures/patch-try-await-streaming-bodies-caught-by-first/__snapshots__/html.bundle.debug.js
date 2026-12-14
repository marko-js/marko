// tags/later.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $setup$1 = [[], ["__tests__/tags/later.marko_0"]];
_shells({ "__tests__/tags/later.marko": "__tests__/tags/later.marko !__tests__/tags/later.marko_0; D ;<button> </button>" });
var later_default = _template("__tests__/tags/later.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	_html(`<button>${_text_mark($scope0_id, "#text/1", seen(`later ${n}`))}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/later.marko_0_n#2");
	_script($scope0_id, "__tests__/tags/later.marko_0");
	_patch_let($scope0_id, "__tests__/tags/later.marko_0_n#2/fill", n);
	_scope($scope0_id, { n }, "__tests__/tags/later.marko", 0, { n: "5:6" });
});

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_5*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D l%;<div id=second> </div><!><!>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D l%;<div id=first> </div><!><!>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"], ["PatchAwaitBody:#text/1", "__tests__/template.marko_4*content"]]], ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_6*content"
	]]], ";D%;<section><!></section>"],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"],
	"__tests__/template.marko_7*shell": "__tests__/template.marko_7*shell !;b%;<!><!><!>",
	"__tests__/template.marko_9*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_msg = _write_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 4), $wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $input_show__closures = new Set();
	const $input_promise__closures = new Set();
	const $input_promise2__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.promise, () => {
				const $scope3_id = _scope_id();
				_html(`<div id=first>${_text_mark($scope3_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 3)}</div>`);
				_if(() => {
					if (input.show) {
						const $scope7_id = _scope_id();
						let open = true;
						_if(() => {
							if (open) {
								const $scope8_id = _scope_id();
								_html(`<p>${_escape(boom("first"))}</p>`);
								_scope($scope8_id, {}, "__tests__/template.marko", "13:12");
								return 0;
							}
						}, $scope7_id, "#text/0", 1, 1, 0, 0, 1);
						_patch_let($scope7_id, "__tests__/template.marko_7_open#1/fill", open);
						_scope($scope7_id, {}, "__tests__/template.marko", "11:10");
						return 0;
					}
				}, $scope3_id, "#text/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_7*shell"], $scope0_reason, 4);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_msg#0:6/subscribe", $cg__input_msg);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_show#0:7/subscribe", $cg__input_show);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope3_id, {}, "__tests__/template.marko", "9:8"), $cg__input_msg && "__tests__/template.marko_3_input_msg#0:6/subscribe", $wg__input_msg || $wg__input_show), $cg__input_show && "__tests__/template.marko_3_input_show#0:7/subscribe", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope3_id);
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_await($scope2_id, "#text/1", input.promise2, () => {
				const $scope4_id = _scope_id();
				_html(`<div id=second>${_text_mark($scope4_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 3)}</div>`);
				_if(() => {
					if (input.show) {
						const $scope9_id = _scope_id();
						const $childScope = _peek_scope_id($scope9_id, "#childScope/0", 0);
						later_default({});
						_patch_child_end();
						_scope($scope9_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "18:10");
						return 0;
					}
				}, $scope4_id, "#text/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_9*shell"], $scope0_reason, 4);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_msg#0:6/subscribe", $cg__input_msg);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_show#0:7/subscribe", $cg__input_show);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope4_id, {
					"ClosureSignalIndex:input_msg/11": $wi__input_msg && 1,
					"ClosureSignalIndex:input_show/12": $wi__input_show && 1
				}, "__tests__/template.marko", "16:8"), $cg__input_msg && "__tests__/template.marko_4_input_msg#0:6/subscribe", $wg__input_msg || $wg__input_show), $cg__input_show && "__tests__/template.marko_4_input_show#0:7/subscribe", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope4_id);
			}, 1, 0, 1, 0, $scope0_reason, 5);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_promise#0:5/subscribe", 1);
			_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_promise2#0:8/subscribe", 1);
			$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 5) && $input_promise2__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:6"), _client_guard($scope0_reason, 2) && "__tests__/template.marko_2_input_promise#0:5/subscribe", 0), _client_guard($scope0_reason, 5) && "__tests__/template.marko_2_input_promise2#0:8/subscribe", 0);
			$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _resume_branch($scope2_id);
		}, void 0, (err) => {
			const $scope6_reason = _scope_reason();
			const $scope6_id = _scope_id();
			_html(`<p>${_text_mark($scope6_id, "#text/0", err.message, 1, 4, 0)}</p>`);
			_scope($scope6_id, {}, "__tests__/template.marko", "20:8");
		}, 0, "__tests__/template.marko_6*content", "__tests__/template.marko_2*content");
		_html("</section>");
		$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_5*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#9/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_msg/11": $wi__input_msg && _unfilled_if($scope0_reason, 3) && $input_msg__closures,
		"ClosureScopes:input_show/12": $wi__input_show && _unfilled_if($scope0_reason, 4) && $input_show__closures,
		"ClosureScopes:input_promise/10": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_promise__closures,
		"ClosureScopes:input_promise2/13": _write_if($scope0_reason, 5) && _unfilled_if($scope0_reason, 5) && $input_promise2__closures
	}, "__tests__/template.marko", 0, { count: "4:6" });
}, 1);
