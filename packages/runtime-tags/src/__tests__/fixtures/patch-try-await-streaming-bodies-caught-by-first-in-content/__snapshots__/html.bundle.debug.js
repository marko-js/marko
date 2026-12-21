// tags/later.marko
const $template$2 = "<button> </button>";
const $walks$2 = " D l";
function seen(label) {
	console.log(`rendered ${label}`);
	return label;
}
const $setup$2 = [[], ["__tests__/tags/later.marko/effect#1"]];
_shells({ "__tests__/tags/later.marko": "__tests__/tags/later.marko !__tests__/tags/later.marko/effect#1; D ;<button> </button>" });
var later_default = _template("__tests__/tags/later.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	_html(`<button>${_text_mark($scope0_id, "#text/1", seen(`later ${n}`))}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/later.marko/effect/n#0");
	_script($scope0_id, "__tests__/tags/later.marko/effect#1");
	_patch_let($scope0_id, "__tests__/tags/later.marko/fill/n#2", n);
	_scope($scope0_id, { n }, "__tests__/tags/later.marko", 0, { n: "5:6" });
});

// tags/boundary.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/boundary.marko/shell#2",
	"__tests__/tags/boundary.marko/content#1"
]]];
_shells({
	"__tests__/tags/boundary.marko/content#1": "__tests__/tags/boundary.marko/content#1",
	"__tests__/tags/boundary.marko/shell#2": "__tests__/tags/boundary.marko/shell#2;b%;<!><!><!>",
	"__tests__/tags/boundary.marko": [$setup$1, ";b%;<!><!><!>"]
});
var boundary_default = _template("__tests__/tags/boundary.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/boundary.marko/subscribe/input_content#0", $cg__input_content);
		$wi__input_content && _subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/boundary.marko", "1:2"), $cg__input_content && "__tests__/tags/boundary.marko/subscribe/input_content#0", $wg__input_content);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", err.message, 1, 4, 0)}</p>`);
		_scope($scope2_id, {}, "__tests__/tags/boundary.marko", "3:4");
	}, 0, "__tests__/tags/boundary.marko/content#1", "__tests__/tags/boundary.marko/shell#2");
	_scope($scope0_id, { "ClosureScopes:input_content/4": $wi__input_content && _unfilled_if($scope0_reason, 0) && $input_content__closures }, "__tests__/tags/boundary.marko", 0);
});

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko/shell#10",
	"",
	"__tests__/template.marko/content#8"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#12": "__tests__/template.marko/shell#12;D l%;<div id=second> </div><!><!>",
	"__tests__/template.marko/shell#11": "__tests__/template.marko/shell#11;D l%;<div id=first> </div><!><!>",
	"__tests__/template.marko/content#1": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#11"], ["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#12"]]], ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko/shell#10": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("b%c")};${/*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$1)}`],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"],
	"__tests__/template.marko/shell#13": "__tests__/template.marko/shell#13 !;b%;<!><!><!>",
	"__tests__/template.marko/shell#15": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2)};${$template$2}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_msg = _write_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 4), $cg__input_promise = _client_guard($scope0_reason, 2), $cg__input_promise2 = _client_guard($scope0_reason, 5), $wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise = _write_if($scope0_reason, 1), $wi__input_msg = _write_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 4);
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
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 1);
		boundary_default({ content: _content("__tests__/template.marko/content#1", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.promise, () => {
				const $scope3_id = _scope_id();
				_html(`<div id=first>${_text_mark($scope3_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 3)}</div>`);
				_if(() => {
					if (input.show) {
						const $scope6_id = _scope_id();
						let open = true;
						_if(() => {
							if (open) {
								const $scope7_id = _scope_id();
								_html(`<p>${_escape(boom("first"))}</p>`);
								_scope($scope7_id, {}, "__tests__/template.marko", "13:12");
								return 0;
							}
						}, $scope6_id, "#text/0", 1, 1, 0, 0, 1);
						_patch_let($scope6_id, "__tests__/template.marko/fill/open#14", open);
						_scope($scope6_id, {}, "__tests__/template.marko", "11:10");
						return 0;
					}
				}, $scope3_id, "#text/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#13"], $scope0_reason, 4);
				$cg__input_msg && _patch_render($scope3_id, "__tests__/template.marko/subscribe/input_msg#4");
				$cg__input_show && _patch_render($scope3_id, "__tests__/template.marko/subscribe/input_show#5");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope3_id, {}, "__tests__/template.marko", "9:8"), $cg__input_msg && "__tests__/template.marko/subscribe/input_msg#4", $wg__input_msg || $wg__input_show), $cg__input_show && "__tests__/template.marko/subscribe/input_show#5", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope3_id);
			}, 1, 0, 0, $scope0_reason, 2);
			_await($scope2_id, "#text/1", input.promise2, () => {
				const $scope4_id = _scope_id();
				_html(`<div id=second>${_text_mark($scope4_id, "#text/0", input.msg, $wg__input_msg, $scope0_reason, 3)}</div>`);
				_if(() => {
					if (input.show) {
						const $scope8_id = _scope_id();
						const $childScope = _peek_scope_id($scope8_id, "#childScope/0", 0);
						later_default({});
						_patch_child_end();
						_scope($scope8_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "18:10");
						return 0;
					}
				}, $scope4_id, "#text/1", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#15"], $scope0_reason, 4);
				$cg__input_msg && _patch_render($scope4_id, "__tests__/template.marko/subscribe/input_msg#6");
				$cg__input_show && _patch_render($scope4_id, "__tests__/template.marko/subscribe/input_show#7");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope4_id, {
					"ClosureSignalIndex:input_msg/11": $wi__input_msg && 1,
					"ClosureSignalIndex:input_show/12": $wi__input_show && 1
				}, "__tests__/template.marko", "16:8"), $cg__input_msg && "__tests__/template.marko/subscribe/input_msg#6", $wg__input_msg || $wg__input_show), $cg__input_show && "__tests__/template.marko/subscribe/input_show#7", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope4_id);
			}, 1, 0, 0, $scope0_reason, 5);
			$cg__input_promise && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_promise#2");
			$cg__input_promise2 && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_promise2#3");
			$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 5) && $input_promise2__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:6"), $cg__input_promise && "__tests__/template.marko/subscribe/input_promise#2", 0), $cg__input_promise2 && "__tests__/template.marko/subscribe/input_promise2#3", 0);
			$wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _resume_branch($scope2_id);
		}, $scope1_id, 0) });
		_patch_child_end();
		_html("</section>");
		_scope($scope1_id, {
			_: $wi__input_promise__OR__input_msg__OR__input_show__OR__input_promise && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope2)
		}, "__tests__/template.marko", "6:2");
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#8");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#9", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_msg/11": $wi__input_msg && $input_msg__closures,
		"ClosureScopes:input_show/12": $wi__input_show && $input_show__closures,
		"ClosureScopes:input_promise/10": _write_if($scope0_reason, 2) && $input_promise__closures,
		"ClosureScopes:input_promise2/13": _write_if($scope0_reason, 5) && $input_promise2__closures
	}, "__tests__/template.marko", 0, { count: "4:6" });
}, 1);
