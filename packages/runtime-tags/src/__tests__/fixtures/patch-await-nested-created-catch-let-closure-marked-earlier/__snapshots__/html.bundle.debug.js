// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
]]];
_shells({
	"__tests__/template.marko_9*content": "__tests__/template.marko_9*content;D ;<p> </p>",
	"__tests__/template.marko_7*content": "__tests__/template.marko_7*content !__tests__/template.marko_7",
	"__tests__/template.marko_6*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_9*content",
		"__tests__/template.marko_7*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_5*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_6*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_4*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_5*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko_3*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_4*content",
		"",
		"__tests__/template.marko_8*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $cg__input_outer = _client_guard($scope0_reason, 4), $wg__input_outer__OR__input_inner = _write_guard($scope0_reason, 0), $cg__input_inner = _client_guard($scope0_reason, 5), $wi__input_inner = _write_if($scope0_reason, 5), $wi__input_outer = _write_if($scope0_reason, 4), $ui__input_outer__OR__input_inner3 = _unfilled_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 3), $sg__input_outer = _server_guard($scope0_reason, 4), $sg__input_inner = _server_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_failA__closures = new Set();
	let $input_inner__closures;
	let $input_outer__closures;
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_failA#0:5/subscribe", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_failA && "__tests__/template.marko_2_input_failA#0:5/subscribe", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:4"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			$input_inner__closures ||= new Set();
			$input_outer__closures ||= new Set();
			_try($scope3_id, "#text/0", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_await($scope4_id, "#text/0", input.outer, (a) => {
					const $scope5_id = _scope_id(), $ui__input_outer__OR__input_inner2 = _unfilled_if($scope0_reason, 0), $ui__input_inner = _unfilled_if($scope0_reason, 5);
					const $await_content__a__closures = new Set();
					_filled_guard($scope0_reason, 4) && $ui__input_inner && _patch_write($scope5_id, "PatchMarkedWrite:a", a, !$sg__input_outer);
					_await($scope5_id, "#text/0", input.inner, (b) => {
						const $scope6_id = _scope_id(), $ui__input_outer__OR__input_inner = _unfilled_if($scope0_reason, 0);
						const $await_content2__b__closures = new Set();
						_filled_guard($scope0_reason, 5) && _unfilled_if($scope0_reason, 4) && _patch_write($scope6_id, "PatchMarkedWrite:b", b, !$sg__input_inner);
						_try($scope6_id, "#text/0", () => {
							const $scope9_reason = _scope_reason();
							const $scope9_id = _scope_id();
							_html(`<p>${_text_mark($scope9_id, "#text/0", a + b === "xy" ? boom("b") : "ok", $wg__input_outer__OR__input_inner, $scope0_reason, 0)}</p>`);
							_unfilled_if($scope0_reason, 4) && $cg__input_outer && _patch_subscribe($scope9_id, "__tests__/template.marko_9_a#5:2/subscribe");
							_unfilled_if($scope0_reason, 5) && $cg__input_inner && _patch_subscribe($scope9_id, "__tests__/template.marko_9_b#6:2/subscribe");
							_patch_render($scope9_id, "__tests__/template.marko_9_a#5:2_b#6:2/setup", ((_filled_guard($scope0_reason, 4) ? " ^^a" : "") + (_filled_guard($scope0_reason, 5) ? " ^b" : "")).slice(1), $scope0_reason, 0);
							_subscribe(_unfilled_if($scope0_reason, 5) && $await_content2__b__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $await_content__a__closures, _scope($scope9_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope6_id) }, "__tests__/template.marko", "14:10"), $cg__input_outer && "__tests__/template.marko_9_a#5:2/subscribe", $wg__input_outer__OR__input_inner), $cg__input_inner && "__tests__/template.marko_9_b#6:2/subscribe", $wg__input_outer__OR__input_inner);
							$wg__input_outer__OR__input_inner || _resume_branch($scope9_id);
						}, void 0, () => {
							const $scope7_reason = _scope_reason();
							const $scope7_id = _scope_id();
							let q = input.label;
							_html(`<button class=q>${_text_mark($scope7_id, "#text/1", q)}</button>${_el_mark($scope7_id, "#button/0")}<em>${_text_mark($scope7_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
							_script($scope7_id, "__tests__/template.marko_7_q#3");
							_script($scope7_id, "__tests__/template.marko_7");
							_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope7_id, "__tests__/template.marko_7_input_label#0:4/subscribe", $cg__input_label);
							_filled_guard($scope0_reason, 1) && _patch_let($scope7_id, "__tests__/template.marko_7_q#3/fill", q);
							_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope7_id, {
								q,
								_: _scope_with_id($scope6_id),
								"ClosureSignalIndex:input_label/9": $wi__input_label && 1
							}, "__tests__/template.marko", "16:12", { q: "17:18" }), $cg__input_label && "__tests__/template.marko_7_input_label#0:4/subscribe");
						}, 0, "__tests__/template.marko_7*content", "__tests__/template.marko_9*content");
						_scope($scope6_id, {
							b: $wi__input_outer && $ui__input_outer__OR__input_inner && b,
							"ClosureScopes:b/14": $wi__input_inner && ($ui__input_outer__OR__input_inner || _unfilled_if($scope0_reason, 3)) && $await_content2__b__closures
						}, "__tests__/template.marko", "13:8", { b: "13:14" });
					}, 1, 0, 0, 0, $scope0_reason, 5);
					_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_input_inner#0:8/subscribe", 1);
					_subscribe($ui__input_inner && $input_inner__closures, _scope($scope5_id, {
						a: $wi__input_inner && $ui__input_outer__OR__input_inner2 && a,
						"ClosureScopes:a/13": $wi__input_outer && ($ui__input_outer__OR__input_inner2 || _unfilled_if($scope0_reason, 3)) && $await_content__a__closures
					}, "__tests__/template.marko", "12:6", { a: "12:12" }), $cg__input_inner && "__tests__/template.marko_5_input_inner#0:8/subscribe", 0);
					_resume_branch($scope5_id);
				}, 1, 0, 0, 0, $scope0_reason, 4);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_outer#0:7/subscribe", 1);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_outer__closures, _scope($scope4_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "11:4"), $cg__input_outer && "__tests__/template.marko_4_input_outer#0:7/subscribe", 0);
				_resume_branch($scope4_id);
			}, () => {
				_scope_reason();
				const $scope8_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko_8*content");
			_scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 3);
	_scope($scope0_id, {
		input_label: input.label,
		input_outer: $wi__input_show && ($ui__input_show || $ui__input_outer__OR__input_inner3 || _unfilled_if($scope0_reason, 4)) && input.outer,
		input_inner: $wi__input_show && ($ui__input_show || $ui__input_outer__OR__input_inner3 || _unfilled_if($scope0_reason, 5)) && input.inner,
		"ClosureScopes:input_label/9": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_failA/10": $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		"ClosureScopes:input_inner/12": $wi__input_inner && ($ui__input_outer__OR__input_inner3 || $ui__input_show) && $input_inner__closures,
		"ClosureScopes:input_outer/11": $wi__input_outer && ($ui__input_outer__OR__input_inner3 || $ui__input_show) && $input_outer__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_outer: ["input.outer"],
		input_inner: ["input.inner"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_outer", input.outer, !$sg__input_outer) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_outer#7/subscribers", "input_outer"), _filled_guard($scope0_reason, 5) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !$sg__input_inner) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_inner#8/subscribers", "input_inner"));
}, 1);
